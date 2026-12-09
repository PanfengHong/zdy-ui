const themeCode = `/* 1. 覆盖基础语义层，组件会自动跟随 */
:root {
  --background: #0f172a;
  --foreground: #e5e7eb;
  --border: #334155;
  --input: #334155;
  --hover: #1e293b;
  --secondary: #1e293b;
  --muted-foreground: #94a3b8;
  --ring: #60a5fa;
}

/* 2. 深色下按需覆盖固定的语义色 */
:root {
  --zdy-color-primary-light: rgba(51, 112, 255, 0.18);
  --zdy-bg-hover: #1e293b;
}`;

const tokenLayers = [
  { layer: '基础语义层', example: '--background / --foreground / --border', note: '对应 shadcn 规范，描述「是什么」' },
  { layer: '品牌与功能层', example: '--zdy-color-primary / --zdy-color-error', note: '具体色值，供编译期函数与固定语义使用' },
  { layer: '组件令牌层', example: '--zdy-text-color / --zdy-bg-container', note: '引用基础语义层并带默认值降级' },
];

const DesignThemingPage = () => {
  return (
    <section className="design-section">
      <h2>主题</h2>
      <div className="design-content">
        <p>
          主题能力建立在三层令牌之上：基础语义层描述界面角色，组件令牌层引用语义层并提供降级值，
          组件样式只消费 <code>var(--zdy-*)</code>，因此换肤不需要改组件代码。
        </p>

        <h3>令牌分层</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>层级</th>
                <th>示例</th>
                <th>职责</th>
              </tr>
            </thead>
            <tbody>
              {tokenLayers.map((item) => (
                <tr key={item.layer}>
                  <td>{item.layer}</td>
                  <td>
                    <code>{item.example}</code>
                  </td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>覆盖方式</h3>
        <pre className="design-code">
          <code>{themeCode}</code>
        </pre>

        <h3>暗色模式要点</h3>
        <ul>
          <li>背景不使用纯黑，推荐深蓝灰（如 <code>#0f172a</code>），降低大面积对比造成的视觉疲劳。</li>
          <li>文字不使用纯白，使用带灰度的高亮色，正文对比度仍需满足 4.5:1。</li>
          <li>浅色系语义背景（如 <code>--zdy-color-primary-light</code>）必须同步替换为低透明度版本。</li>
          <li>阴影在深色模式下几乎不可见，改用边框或提升背景亮度表达层级。</li>
          <li>图片、插画、状态图需要提供深色版本或降低亮度，避免刺眼。</li>
        </ul>

        <h3>注意事项</h3>
        <ul>
          <li>业务代码禁止硬编码色值，否则切换主题时会成为「漏网之鱼」。</li>
          <li>品牌色与安全色（成功、警告、错误）在深浅主题中保持色相一致，仅调整明度。</li>
          <li>主题切换应作用于根节点，局部覆盖需限定作用域，避免污染全局。</li>
        </ul>

        <div className="design-note">
          完整的令牌清单可在「CSS」页面查看，包含颜色、间距、阴影、圆角与层级的全部变量。
        </div>
      </div>
    </section>
  );
};

export default DesignThemingPage;
