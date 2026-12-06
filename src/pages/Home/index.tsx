import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/pc/Button/Button';
import Tabs from '../../components/pc/Tabs/Tabs';
import Tag from '../../components/pc/Tag/Tag';
import Icon from '../../components/shared/Icon/Icon';
import { highlightCode } from '../Components/highlightCode';
import {
  designMenuGroups,
  getNonInfoGroups,
  mobileMenuGroups,
  mobileTotalComponents,
} from '../../routes/menuConfig';
import MobilePreview from './MobilePreview/MobilePreview';
import PcPreview from './PcPreview/PcPreview';
import './Home.css';

const installCode = `# npm
npm install zdy-design

# pnpm
pnpm add zdy-design`;

const pcUsageCode = `import {
  Button,
  Dialog,
  Form
} from 'zdy-design';

// 样式已在构建时自动注入，无需手动引入 CSS
export default function App() {
  return (
    <Button type="primary" onClick={() => console.log('ok')}>
      开始使用
    </Button>
  );
}`;

const mobileUsageCode = `import {
  MAlert,
  MButton,
  MInput
} from 'zdy-design/mobile';

// 移动端样式独立注入，与 PC 端互不影响
export default function App() {
  return (
    <>
      <MAlert type="info" message="移动端组件已接入" />
      <MButton type="primary">开始使用</MButton>
    </>
  );
}`;

const pcUsageHtml = highlightCode(pcUsageCode);
const mobileUsageHtml = highlightCode(mobileUsageCode);

const renderInstallLine = (line: string, index: number) => {
  if (line.startsWith('#')) {
    return <span key={index} className="home-terminal-comment">{line}</span>;
  }
  if (!line) {
    return <span key={index} className="home-terminal-empty">{'\u00a0'}</span>;
  }
  return <span key={index} className="home-terminal-command">{line}</span>;
};

const pcGroups = getNonInfoGroups();
const componentCount = pcGroups.reduce((sum, group) => sum + group.items.length, 0);

const HomePage = () => {
  const [guideTab, setGuideTab] = useState<'pc' | 'mobile'>('pc');

  const openGuide = (tab: 'pc' | 'mobile') => {
    setGuideTab(tab);
    document.getElementById('home-guide')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero-deco home-hero-deco-1" />
        <div className="home-hero-deco home-hero-deco-2" />
        <div className="home-hero-grid" />
        <div className="home-hero-inner">
          <Tag
            className="home-hero-badge"
            color="blue"
            icon={<Icon type="circle-check" size={14} />}
            shape="round"
            size="large"
          >
            v2.0 正式发布
          </Tag>
          <h1 className="home-hero-title">
            Zdy <span className="highlight">Design</span>
          </h1>
          <p className="home-hero-desc">
            一款支持 PC 与移动端的 React 组件库，开箱即用、类型完备，
            帮助开发者快速构建一致、优雅的企业级应用界面。
          </p>
          <div className="home-hero-actions">
            <Link to="/components/overview">
              <Button type="primary" size="large" shape="round">开始使用</Button>
            </Link>
            <Link to="/design/introduction">
              <Button size="large" shape="round">设计规范</Button>
            </Link>
          </div>
          <div className="home-hero-meta">
            <span>{componentCount}+ 组件</span>
            <i />
            <span>PC / Mobile 双端</span>
            <i />
            <span>TypeScript</span>
          </div>
        </div>
      </section>

      {/* PC 端组件库 */}
      <section className="home-band home-band--pc">
        <div className="home-section home-section--wide">
          <div className="home-platform home-platform--pc">
            <div className="home-platform-visual">
              <PcPreview
                componentCount={componentCount}
                mobileComponentCount={mobileTotalComponents}
                designGroupCount={designMenuGroups[0].items.length}
              />
            </div>
            <div className="home-platform-info">
              <Tag
                className="home-platform-badge"
                color="blue"
                icon={<Icon type="monitor" size={14} color="currentColor" />}
                shape="round"
                size="default"
              >
                PC Library
              </Tag>
              <h2>PC 端组件库</h2>
              <p className="home-platform-desc">
                面向中后台与管理平台的桌面端组件集合，覆盖表格、表单、弹窗、导航等复杂交互场景，
                适配大屏布局与高密度信息展示。
              </p>
              <div className="home-platform-actions">
                <Link to="/components/overview">
                  <Button type="primary" shape="round" size="large">浏览 PC 组件</Button>
                </Link>
                <Button
                  type="default"
                  shape="round"
                  size="large"
                  onClick={() => openGuide('pc')}
                >
                  PC 端接入
                </Button>
              </div>
              <div className="home-platform-meta">
                <div className="home-platform-meta-item">
                  <strong>{componentCount}+</strong>
                  <span>PC 组件</span>
                </div>
                <div className="home-platform-meta-item">
                  <strong>{pcGroups.length}</strong>
                  <span>组件分类</span>
                </div>
                <div className="home-platform-meta-item">
                  <strong>100%</strong>
                  <span>TypeScript</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 移动端组件库 */}
      <section className="home-band home-band--mobile">
        <div className="home-section home-section--wide">
          <div className="home-platform home-platform--mobile">
            <div className="home-platform-info">
              <Tag
                className="home-platform-badge"
                color="cyan"
                icon={<Icon type="smartphone" size={14} color="currentColor" />}
                shape="round"
                size="default"
              >
                Mobile Library
              </Tag>
              <h2>移动端组件库</h2>
              <p className="home-platform-desc">
                面向触屏场景独立实现的组件集合，与桌面端共享设计语言和 TypeScript 类型，
                覆盖按钮、表单、反馈、展示等高频场景。
              </p>
              <div className="home-platform-actions">
                <Link to="/components/overview?platform=mobile">
                  <Button type="primary" shape="round" size="large">浏览移动端组件</Button>
                </Link>
                <Button
                  type="default"
                  shape="round"
                  size="large"
                  onClick={() => openGuide('mobile')}
                >
                  移动端接入
                </Button>
              </div>
              <div className="home-platform-meta">
                <div className="home-platform-meta-item">
                  <strong>{mobileTotalComponents}</strong>
                  <span>移动组件</span>
                </div>
                <div className="home-platform-meta-item">
                  <strong>{mobileMenuGroups.length}</strong>
                  <span>场景分类</span>
                </div>
                <div className="home-platform-meta-item">
                  <strong>100%</strong>
                  <span>TypeScript</span>
                </div>
              </div>
            </div>
            <div className="home-platform-visual">
              <MobilePreview />
            </div>
          </div>
        </div>
      </section>

      {/* 接入指南 */}
      <section className="home-band home-band--gray" id="home-guide">
        <div className="home-section">
          <h2 className="home-section-title">接入指南</h2>
          <p className="home-section-subtitle">两步完成接入，即刻在你的项目中使用 Zdy Design</p>
          <div className="home-guide">
            <div className="home-guide-card">
              <div className="home-guide-card-header">
                <Icon type="package" size={16} className="home-guide-icon" />
                <span>第一步 · 安装依赖</span>
              </div>
              <div className="home-terminal">
                <div className="home-terminal-bar">
                  <span className="home-terminal-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="home-terminal-title">Terminal</span>
                </div>
                <pre className="home-code-block home-code-block--terminal">
                  <code>{installCode.split('\n').map(renderInstallLine)}</code>
                </pre>
              </div>
            </div>
            <div className="home-guide-card home-guide-card--usage">
              <div className="home-guide-card-header">
                <Icon type="component" size={16} className="home-guide-icon" />
                <span>第二步 · 引入使用</span>
              </div>
              <Tabs
                className="home-guide-tabs"
                size="small"
                type="capsule"
                activeKey={guideTab}
                onChange={key => setGuideTab(key === 'mobile' ? 'mobile' : 'pc')}
              >
                <Tabs.TabPane tabKey="pc" title="PC 端">
                  <pre className="home-code-block home-code-block--syntax">
                    <code dangerouslySetInnerHTML={{ __html: pcUsageHtml }} />
                  </pre>
                </Tabs.TabPane>
                <Tabs.TabPane tabKey="mobile" title="移动端">
                  <pre className="home-code-block home-code-block--syntax">
                    <code dangerouslySetInnerHTML={{ __html: mobileUsageHtml }} />
                  </pre>
                </Tabs.TabPane>
              </Tabs>
            </div>
          </div>
          <div className="home-guide-footer">
            <Link to="/components/overview">
              <Button type="primary" shape="round">
                浏览全部组件
                <Icon type="chevron-right" size={14} className="home-guide-btn-icon" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="home-footer">
        Made with <Icon type="heart" size={13} color="#ff5c5c" className="home-footer-heart" /> by Zdy Design Team
      </footer>
    </div>
  );
};

export default HomePage;
