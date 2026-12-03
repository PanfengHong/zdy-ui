const pcSpecs = [
  { item: '正文字号', value: '14px', token: '--zdy-font-size-base' },
  { item: '辅助字号', value: '12px', token: '--zdy-font-size-small' },
  { item: '强调字号', value: '16px', token: '--zdy-font-size-large' },
  { item: '控件高度', value: '28 / 32 / 36 / 40px', token: '按组件类型区分' },
  { item: '圆角', value: '4 / 5 / 8px', token: '--zdy-border-radius-sm / base / lg' },
];

const mobileSpecs = [
  { size: 'small', font: '14px', height: '36px' },
  { size: 'default', font: '16px', height: '44px' },
  { size: 'large', font: '18px', height: '56px' },
];

const DesignSizePage = () => {
  return (
    <section className="design-section">
      <h2>尺寸与密度</h2>
      <div className="design-content">
        <p>
          尺寸规范约束控件高度、字号与可点击区域。PC 端强调信息密度，移动端优先保证触控准确率，
          两端使用同一套语义尺寸（small / default / large）。
        </p>

        <h3>PC 端</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>项目</th>
                <th>取值</th>
                <th>令牌</th>
              </tr>
            </thead>
            <tbody>
              {pcSpecs.map((item) => (
                <tr key={item.item}>
                  <td>{item.item}</td>
                  <td>{item.value}</td>
                  <td>
                    <code>{item.token}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>移动端</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>尺寸</th>
                <th>字号</th>
                <th>最小高度</th>
              </tr>
            </thead>
            <tbody>
              {mobileSpecs.map((item) => (
                <tr key={item.size}>
                  <td>
                    <code>{item.size}</code>
                  </td>
                  <td>{item.font}</td>
                  <td>{item.height}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>密度选择</h3>
        <div className="design-card-grid">
          <div className="design-card">
            <h4>紧凑密度</h4>
            <p>用于表格、配置类后台。控件高度 28–32px，行高 44–48px，适合鼠标精确操作。</p>
          </div>
          <div className="design-card">
            <h4>默认密度</h4>
            <p>常规业务页面的默认选择。控件 32–36px，表单行间距 16–24px。</p>
          </div>
          <div className="design-card">
            <h4>宽松密度</h4>
            <p>用于营销页、引导流程。控件 40px 以上，区块留白不小于 32px。</p>
          </div>
          <div className="design-card">
            <h4>触控优先</h4>
            <p>移动端可点击区域不小于 44×44px，列表项最小高度 44px，图标按钮需扩展热区。</p>
          </div>
        </div>

        <h3>使用规范</h3>
        <ul>
          <li>同一页面内同层级控件使用相同尺寸，不要混用 small 与 large。</li>
          <li>移动端字号不小于 14px；正文使用 16px，避免浏览器自动放大输入框。</li>
          <li>可点击区域可以大于视觉尺寸，通过 padding 扩展，而不放大图标本身。</li>
          <li>尺寸调整必须通过令牌或组件 <code>size</code> 属性，避免局部硬编码高度。</li>
        </ul>
      </div>
    </section>
  );
};

export default DesignSizePage;
