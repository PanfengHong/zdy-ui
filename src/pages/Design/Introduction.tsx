import { highlightCode } from '../Components/highlightCode';

const usageCode = `import { Button, Input } from 'zdy-design';

export default function App() {
  return (
    <>
      <Input placeholder="请输入" />
      <Button type="primary">开始使用</Button>
    </>
  );
}`;
const usageHtml = highlightCode(usageCode);

const DesignIntroductionPage = () => {
  return (
    <section className="design-section">
      <h2>介绍</h2>
      <div className="design-content">
        <p>
          欢迎使用 <strong>Zdy Design</strong> 设计体系。本设计体系致力于为开发者和设计师提供
          一套完整的设计规范和组件库，帮助快速构建高质量的用户界面。
        </p>

        <h3>设计理念</h3>
        <ul>
          <li><strong>一致性</strong>：统一的视觉语言和交互模式</li>
          <li><strong>可扩展性</strong>：模块化的组件设计，支持灵活组合</li>
          <li><strong>易用性</strong>：清晰的 API 设计和完善的文档</li>
          <li><strong>可访问性</strong>：遵循 WAI-ARIA 标准，支持键盘导航</li>
        </ul>

        <h3>快速开始</h3>
        <div className="design-terminal">
          <div className="design-terminal-bar">
            <span className="design-terminal-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="design-terminal-title">Terminal</span>
          </div>
          <pre className="design-code design-code--terminal">
            <code><span className="design-terminal-command">npm install zdy-design</span></code>
          </pre>
        </div>
        <pre className="design-code design-code--syntax">
          <code dangerouslySetInnerHTML={{ __html: usageHtml }} />
        </pre>
      </div>
    </section>
  );
};

export default DesignIntroductionPage;
