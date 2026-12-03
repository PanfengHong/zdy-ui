const typeScale = [
  { name: '标题 H1', size: 38, weight: 600, lineHeight: '1.3', sample: '页面主标题' },
  { name: '标题 H2', size: 30, weight: 600, lineHeight: '1.3', sample: '页面主标题' },
  { name: '标题 H3', size: 24, weight: 600, lineHeight: '1.4', sample: '区块标题' },
  { name: '标题 H4', size: 20, weight: 600, lineHeight: '1.4', sample: '区块标题' },
  { name: '标题 H5', size: 16, weight: 600, lineHeight: '1.4', sample: '卡片标题' },
  { name: '标题 H6', size: 14, weight: 600, lineHeight: '1.5', sample: '分组标题' },
  { name: '正文', size: 14, weight: 400, lineHeight: '1.6', sample: '正文文字内容' },
  { name: '辅助文字', size: 12, weight: 400, lineHeight: '1.5', sample: '辅助说明文字', muted: true },
  { name: '代码', size: 13, weight: 400, lineHeight: '1.8', sample: 'const value = 1;', mono: true },
];

const weightSpecs = [
  { weight: 400, name: 'Regular', usage: '正文、长段落、辅助说明' },
  { weight: 500, name: 'Medium', usage: '按钮、表头、表单标签、强调文本' },
  { weight: 600, name: 'Semibold', usage: '各级标题、弹窗标题' },
  { weight: 700, name: 'Bold', usage: '关键数据、结果页强调，不宜大面积使用' },
];

const lineHeightSpecs = [
  { scene: '标题', value: '1.3 – 1.4', note: '字号越大行高越紧，保持标题的紧凑感' },
  { scene: '正文', value: '1.6 – 1.7', note: '长文本可读性最佳区间' },
  { scene: '辅助文字', value: '1.5', note: '短文本，避免占用过多纵向空间' },
  { scene: '代码与数据', value: '1.8', note: '等宽字体需要更宽松的行高' },
];

const DesignTypographyPage = () => {
  return (
    <section className="design-section">
      <h2>字体</h2>
      <div className="design-content">
        <p>
          字体规范定义了文字的字号、字重、行高和字间距，确保界面文字的层次感和可读性。
        </p>

        <h3>字体家族</h3>
        <div className="font-family-list">
          <div className="font-family-item">
            <span className="font-family-label">默认字体</span>
            <code>
              -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial
            </code>
          </div>
          <div className="font-family-item">
            <span className="font-family-label">等宽字体</span>
            <code>'JetBrains Mono', 'SFMono-Regular', Menlo, Consolas, monospace</code>
          </div>
        </div>

        <h3>文本层级</h3>
        <div className="typography-scale">
          {typeScale.map((item) => (
            <div className="type-scale-item" key={item.name}>
              <span className="type-scale-name">{item.name}</span>
              <span
                className="type-scale-sample"
                style={{
                  fontSize: `${item.size}px`,
                  fontWeight: item.weight,
                  lineHeight: item.lineHeight,
                  fontFamily: item.mono ? "'JetBrains Mono', Menlo, Consolas, monospace" : undefined,
                  color: item.muted ? 'rgba(0, 0, 0, 0.65)' : undefined,
                }}
              >
                Aa {item.sample}
              </span>
              <code>
                {item.size}px / {item.weight} / {item.lineHeight}
              </code>
            </div>
          ))}
        </div>

        <h3>字重</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>字重</th>
                <th>名称</th>
                <th>使用场景</th>
              </tr>
            </thead>
            <tbody>
              {weightSpecs.map((item) => (
                <tr key={item.weight}>
                  <td>
                    <code>{item.weight}</code>
                  </td>
                  <td>{item.name}</td>
                  <td>{item.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>行高</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>场景</th>
                <th>行高</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              {lineHeightSpecs.map((item) => (
                <tr key={item.scene}>
                  <td>{item.scene}</td>
                  <td>{item.value}</td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>使用规范</h3>
        <ul>
          <li>标题层级按 H1–H6 顺序使用，不跳级，页面同一区块只保留一个视觉主标题。</li>
          <li>正文最小 12px，移动端正文使用 16px，避免浏览器对输入框自动放大。</li>
          <li>字重用于区分层级，不要同时用字号、字重和颜色三种方式重复强调同一元素。</li>
          <li>数字与代码使用等宽字体，保证对齐；金额、计数等关键数字可用 700 字重。</li>
          <li>正文行长控制在 60–80 个字符，超出时增加容器宽度或分栏，而不是缩小字号。</li>
        </ul>
      </div>
    </section>
  );
};

export default DesignTypographyPage;
