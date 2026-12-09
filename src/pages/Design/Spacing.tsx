const DesignSpacingPage = () => {
  const spacingScale = [
    { name: 'xs', value: 4, token: '--space-xs' },
    { name: 'sm', value: 8, token: '--space-sm' },
    { name: 'md', value: 12, token: '--space-md' },
    { name: 'base', value: 16, token: '--space-base' },
    { name: 'lg', value: 20, token: '--space-lg' },
    { name: 'xl', value: 24, token: '--space-xl' },
    { name: '2xl', value: 32, token: '--space-2xl' },
    { name: '3xl', value: 48, token: '--space-3xl' },
  ];

  const usageSpecs = [
    { relation: '图标与文字', value: '4 – 8px', note: '同一操作单元内部，保持紧密关联' },
    { relation: '按钮内左右内边距', value: '12 – 20px', note: '随按钮尺寸递增，保证文字不贴边' },
    { relation: '表单标签与控件', value: '8px', note: '标签在上时保持 8px，左侧对齐时用 12px' },
    { relation: '表单行之间', value: '16 – 24px', note: '同一分组内取 16px，分组之间取 24px' },
    { relation: '卡片内边距', value: '16 – 24px', note: '普通卡片 16px，内容型卡片 24px' },
    { relation: '卡片之间', value: '16px', note: '栅格布局使用 gutter 统一控制' },
    { relation: '区块之间', value: '32 – 48px', note: '不同主题区块之间，用留白代替分割线' },
    { relation: '页面左右边距', value: '24px / 16px', note: 'PC 24px，移动端 16px' },
  ];

  return (
    <section className="design-section">
      <h2>间距</h2>
      <div className="design-content">
        <p>
          间距是设计体系中控制元素之间距离的基础。统一的间距规范能够让界面看起来更加协调和专业。
        </p>

        <h3>间距标尺</h3>
        <div className="spacing-scale">
          {spacingScale.map((s) => (
            <div key={s.name} className="spacing-item">
              <div className="spacing-label">
                <span className="spacing-name">{s.name}</span>
                <span className="spacing-value">{s.value}px</span>
              </div>
              <div className="spacing-bar-container">
                <div
                  className="spacing-bar"
                  style={{ width: `${s.value * 4}px`, height: '12px', backgroundColor: '#3370ff', borderRadius: '2px' }}
                ></div>
              </div>
              <code>{s.token}</code>
            </div>
          ))}
        </div>

        <h3>应用规则</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>关系</th>
                <th>建议间距</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              {usageSpecs.map((item) => (
                <tr key={item.relation}>
                  <td>{item.relation}</td>
                  <td>{item.value}</td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>核心原则</h3>
        <div className="design-card-grid">
          <div className="design-card">
            <h4>以 8px 为基准</h4>
            <p>4px 作为半格，用于图标与文字的微调；其余间距尽量取 8 的倍数，保证跨页面节奏一致。</p>
          </div>
          <div className="design-card">
            <h4>亲密性原则</h4>
            <p>相关元素靠近、无关元素拉开。间距本身就是分组手段，优先于加边框或分割线。</p>
          </div>
          <div className="design-card">
            <h4>用 padding 控制内部</h4>
            <p>容器内部留白使用 padding，元素之间的关系使用 gap 或 margin，避免互相抵消产生负边距。</p>
          </div>
          <div className="design-card">
            <h4>纵向节奏统一</h4>
            <p>同一页面内标题到内容、内容到下一区块的间距保持固定，不要逐块微调。</p>
          </div>
        </div>

        <div className="design-note">
          避免出现 5、6、10、14 等非标尺数值。确需微调时优先调整对齐方式或容器宽度，而不是打破间距体系。
        </div>
      </div>
    </section>
  );
};

export default DesignSpacingPage;
