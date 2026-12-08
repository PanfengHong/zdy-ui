import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { pcDemoLoaders } from '../../../components/pc/demos';
import { mobileDemoLoaders } from '../../../components/mobile/demos';
import { findMenuItemByComponent, mobileMenuItems } from '../../../routes/menuConfig';
import type { MenuItem } from '../../../routes/menuConfig';
import ApiTable from '../ApiTable/ApiTable';
import DemoBlock from '../DemoBlock/DemoBlock';
import DocsContent from '../DocsContent/DocsContent';
import { highlightCode } from '../highlightCode';
import IPhoneFrame from '../IPhoneFrame/IPhoneFrame';
import type { DemoConfig } from './types';
import {
  getCachedDemoConfig,
  getDemoCacheKey,
  setCachedDemoConfig
} from './demoCache';
import '../codeBlock.css';
import './Demo.css';

interface DemoPageContentProps {
  item: MenuItem;
  isMobile: boolean;
}

// 组件详情内容：按需加载当前组件的 demo 配置
const DemoPageContent = ({ item, isMobile }: DemoPageContentProps) => {
  const name = item.component || '';
  const loader = isMobile ? mobileDemoLoaders[name] : pcDemoLoaders[name];
  const cacheKey = getDemoCacheKey(name, isMobile);
  const [config, setConfig] = useState<DemoConfig | null | undefined>(() =>
    getCachedDemoConfig(name, isMobile)
  );

  useEffect(() => {
    if (!loader) {
      setConfig(null);
      return;
    }

    const cached = getCachedDemoConfig(name, isMobile);
    if (cached) {
      setConfig(cached);
      return;
    }

    let cancelled = false;
    setConfig(undefined);

    loader()
      .then(loaded => {
        setCachedDemoConfig(name, isMobile, loaded);
        if (!cancelled) setConfig(loaded);
      })
      .catch(() => {
        if (!cancelled) setConfig(null);
      });

    return () => {
      cancelled = true;
    };
  }, [cacheKey, loader, name, isMobile]);

  const isLoading = Boolean(loader) && config === undefined;
  const [englishName, chineseName = ''] = item.label.split(' ');
  const api = config?.api || [];
  const staticMethods = config?.staticMethods || [];
  const staticMethodCode = staticMethods
    .map(method => `// ${method.desc}\n${method.name}`)
    .join('\n\n');
  const intro =
    config?.intro ||
    (isMobile
      ? `${chineseName}（${name}）组件面向触屏场景，提供移动端专用的尺寸、间距与交互反馈。`
      : `${chineseName || item.label}（${englishName}）组件面向中后台桌面场景，遵循 Zdy Design 设计语言，提供一致的交互方式与 API 命名。`);

  return (
    <DocsContent
      preview={
        isMobile ? (
          <>
            <IPhoneFrame>
              {config ? (
                <div className="mobile-doc-preview-inner">
                  {config.demos.map(demo => (
                    <div className="mdemo-block" key={demo.title}>
                      {config.demos.length > 1 && (
                        <span className="mdemo-block-title">{demo.title}</span>
                      )}
                      {demo.render}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mdemo-placeholder">
                  <strong>{name}</strong>
                  <span>{isLoading ? '示例加载中…' : '示例整理中'}</span>
                </div>
              )}
            </IPhoneFrame>
            <span className="docs-preview-caption">实时预览 · iPhone 17 Pro</span>
          </>
        ) : undefined
      }
    >
      <div className="docs-breadcrumb">
        <Link to={isMobile ? '/components/overview?platform=mobile' : '/components/overview'}>
          {isMobile ? '移动端组件库' : 'PC端组件库'}
        </Link>
        <span>/</span>
        <span>{isMobile ? chineseName || name : item.label}</span>
      </div>
      <h1 className="docs-title">
        {englishName}
        <em>{chineseName}</em>
      </h1>
      <p className="docs-intro">{intro}</p>

      {config ? (
        isMobile ? (
          config.demos.map(demo => (
            <section className="mobile-doc-example" key={demo.title}>
              <h3>{demo.title}</h3>
              {demo.desc && <p>{demo.desc}</p>}
              <pre className="docs-code-block">
                <code dangerouslySetInnerHTML={{ __html: highlightCode(demo.code) }} />
              </pre>
            </section>
          ))
        ) : (
          <section className="component-section">
            {config.demos.map(demo => (
              <div key={demo.title} className="component-group">
                <h3>{demo.title}</h3>
                <DemoBlock code={demo.code}>{demo.render}</DemoBlock>
              </div>
            ))}
          </section>
        )
      ) : isLoading ? (
        <div className="mobile-doc-empty">
          <h3>示例加载中…</h3>
        </div>
      ) : (
        <div className="mobile-doc-empty">
          <h3>示例整理中</h3>
          <p>该组件的示例正在补充，可先查看组件本身的属性定义。</p>
        </div>
      )}

      {api.length > 0 && (
        <div className="component-group" style={{ marginTop: '32px' }}>
          <h3>API</h3>
          <ApiTable dataSource={api} />
          {config?.baseProps !== false && (
            <p className="component-api-common-tip">
              所有组件均支持 <code>className</code>（string，自定义类名）与 <code>style</code>（CSSProperties，自定义样式）。
            </p>
          )}
        </div>
      )}

      {staticMethods.length > 0 && (
        <div className="component-group" style={{ marginTop: '32px' }}>
          <h3>静态方法</h3>
          <pre className="docs-code-block">
            <code dangerouslySetInnerHTML={{ __html: highlightCode(staticMethodCode) }} />
          </pre>
          {staticMethods.map(method =>
            method.params && method.params.length > 0 ? (
              <div className="component-static-method-params" key={method.name}>
                <h4>{method.name} 参数</h4>
                <ApiTable dataSource={method.params} />
              </div>
            ) : null
          )}
        </div>
      )}
    </DocsContent>
  );
};

// 组件详情页：PC 与移动端的 demo 渲染统一在此实现，配置由各组件目录提供
const ComponentDemoPage = () => {
  const { componentName } = useParams<{ componentName: string }>();
  const [searchParams] = useSearchParams();
  const isMobile = searchParams.get('platform') === 'mobile';

  const item = isMobile
    ? mobileMenuItems.find(entry => entry.component === componentName)
    : componentName
      ? findMenuItemByComponent(componentName)
      : undefined;

  if (!item) {
    return (
      <DocsContent>
        <div className="docs-breadcrumb">
          <Link to={isMobile ? '/components/overview?platform=mobile' : '/components/overview'}>
            {isMobile ? '移动端组件库' : '组件库'}
          </Link>
          <span>/</span>
          <span>{isMobile ? '未找到组件' : '组件开发中'}</span>
        </div>
        <h1 className="docs-title">{isMobile ? '未找到该组件' : '组件开发中'}</h1>
        <section className="component-section">
          <p>该组件正在开发中，敬请期待...</p>
        </section>
      </DocsContent>
    );
  }

  return (
    <DemoPageContent
      key={`${isMobile ? 'mobile' : 'pc'}-${item.component || item.id}`}
      item={item}
      isMobile={isMobile}
    />
  );
};

export default ComponentDemoPage;
