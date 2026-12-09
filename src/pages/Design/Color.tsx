const DesignColorPage = () => {
  const primaryColors = [
    { name: 'Primary', color: '#3370ff' },
    { name: 'Success', color: '#52c41a' },
    { name: 'Warning', color: '#faad14' },
    { name: 'Error', color: '#ff4d4f' },
    { name: 'Info', color: '#3370ff' },
  ];

  const neutralColors = [
    { name: 'Text Primary', color: 'rgba(0, 0, 0, 0.85)' },
    { name: 'Text Secondary', color: 'rgba(0, 0, 0, 0.65)' },
    { name: 'Text Disabled', color: 'rgba(0, 0, 0, 0.25)' },
    { name: 'Border', color: '#d9d9d9' },
    { name: 'Background', color: '#f5f5f5' },
    { name: 'Surface', color: '#ffffff' },
  ];

  const paletteColors = [
    '#3370ff', '#6e96ff', '#9dbaff', '#c2d5ff', '#e0eaff', '#f0f4ff', '#f3f6ff',
    '#52c41a', '#73d13d', '#95de64', '#b7eb8f', '#d9f7be', '#f6ffed',
    '#faad14', '#ffc53d', '#ffd666', '#ffe58f', '#fff1b8', '#fffbe6',
    '#ff4d4f', '#ff7875', '#ffa39e', '#ffccc7', '#ffe2e0', '#fff1f0',
  ];

  const brandScale = [
    { step: '1', color: '#f0f4ff' },
    { step: '2', color: '#e0eaff' },
    { step: '3', color: '#c2d5ff' },
    { step: '4', color: '#9dbaff' },
    { step: '5', color: '#6e96ff' },
    { step: '6', color: '#3370ff', base: true },
    { step: '7', color: '#245bdb' },
    { step: '8', color: '#1a47b8' },
    { step: '9', color: '#123694' },
    { step: '10', color: '#0b2870' },
  ];

  const semanticUsage = [
    {
      name: '成功 Success',
      color: '#52c41a',
      scene: '操作成功、完成状态、正向数据趋势',
      avoid: '不用作主操作按钮或大面积装饰',
      token: '--zdy-color-success',
    },
    {
      name: '警告 Warning',
      color: '#faad14',
      scene: '需要关注但不阻断流程，如额度不足、即将到期',
      avoid: '不用于最终失败结果，避免与错误混淆',
      token: '--zdy-color-warning',
    },
    {
      name: '错误 Error',
      color: '#ff4d4f',
      scene: '操作失败、必填校验、删除等破坏性操作',
      avoid: '不用于普通提示或装饰性强调',
      token: '--zdy-color-error',
    },
    {
      name: '信息 Info',
      color: '#3370ff',
      scene: '中性说明、帮助提示、进行中的状态',
      avoid: '不与主操作按钮同时抢占视觉焦点',
      token: '--zdy-color-info',
    },
  ];

  const darkMapping = [
    { token: '--background', light: '#ffffff', dark: '#0f172a', note: '页面与容器背景' },
    { token: '--foreground', light: '#333333', dark: '#e5e7eb', note: '正文文本' },
    { token: '--muted-foreground', light: '#666666', dark: '#94a3b8', note: '次级文本' },
    { token: '--border', light: '#e8e8e8', dark: '#334155', note: '边框与分割线' },
    { token: '--hover', light: '#f5f5f5', dark: '#1e293b', note: '悬停背景' },
    { token: '--zdy-color-primary-light', light: '#eef3ff', dark: 'rgba(51, 112, 255, 0.18)', note: '浅主色背景' },
  ];

  return (
    <section className="design-section">
      <h2>色彩</h2>
      <div className="design-content">
        <p>
          色彩是设计体系中最核心的部分之一。合理的色彩搭配能够营造氛围、传递信息、引导用户操作。
        </p>

        <h3>功能色</h3>
        <div className="color-grid">
          {primaryColors.map((c) => (
            <div key={c.name} className="color-card">
              <div className="color-swatch" style={{ backgroundColor: c.color }}></div>
              <div className="color-info">
                <div className="color-name">{c.name}</div>
                <div className="color-value">{c.color}</div>
              </div>
            </div>
          ))}
        </div>

        <h3>品牌色阶</h3>
        <p>
          品牌色以 10 级色阶表达状态与深浅：第 6 级为基准色，向上用于大面积浅底，向下用于按下、深色底与强调文本。
        </p>
        <div className="design-demo">
          <div style={{ display: 'flex', borderRadius: '8px', overflow: 'hidden' }}>
            {brandScale.map((item) => (
              <div
                key={item.step}
                style={{
                  flex: 1,
                  padding: '20px 8px',
                  backgroundColor: item.color,
                  color: Number(item.step) <= 5 ? '#333' : '#fff',
                  textAlign: 'center',
                  fontSize: '12px',
                }}
              >
                <div style={{ fontWeight: 600 }}>{item.step}</div>
                <div>{item.color}</div>
                {item.base && <div style={{ marginTop: '4px' }}>base</div>}
              </div>
            ))}
          </div>
        </div>

        <h3>语义色使用场景</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>语义</th>
                <th>使用场景</th>
                <th>避免</th>
                <th>令牌</th>
              </tr>
            </thead>
            <tbody>
              {semanticUsage.map((item) => (
                <tr key={item.name}>
                  <td>
                    <span
                      style={{
                        display: 'inline-block',
                        width: '8px',
                        height: '8px',
                        marginRight: '8px',
                        borderRadius: '50%',
                        backgroundColor: item.color,
                      }}
                    ></span>
                    {item.name}
                  </td>
                  <td>{item.scene}</td>
                  <td>{item.avoid}</td>
                  <td>
                    <code>{item.token}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>中性色</h3>
        <div className="color-grid">
          {neutralColors.map((c) => (
            <div key={c.name} className="color-card">
              <div
                className="color-swatch"
                style={{
                  backgroundColor: c.color,
                  border: c.color === 'transparent' || c.color.startsWith('#fff') ? '1px solid #e8e8e8' : 'none',
                }}
              ></div>
              <div className="color-info">
                <div className="color-name">{c.name}</div>
                <div className="color-value">{c.color}</div>
              </div>
            </div>
          ))}
        </div>

        <h3>色板</h3>
        <div className="color-palette">
          {paletteColors.map((c, i) => (
            <div
              key={i}
              className="palette-cell"
              style={{ backgroundColor: c }}
              title={c}
            ></div>
          ))}
        </div>

        <h3>暗色模式映射</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>令牌</th>
                <th>浅色</th>
                <th>深色</th>
                <th>用途</th>
              </tr>
            </thead>
            <tbody>
              {darkMapping.map((item) => (
                <tr key={item.token}>
                  <td>
                    <code>{item.token}</code>
                  </td>
                  <td>
                    <span
                      style={{
                        display: 'inline-block',
                        width: '12px',
                        height: '12px',
                        marginRight: '6px',
                        verticalAlign: '-1px',
                        border: '1px solid #e8e8e8',
                        borderRadius: '2px',
                        backgroundColor: item.light,
                      }}
                    ></span>
                    {item.light}
                  </td>
                  <td>
                    <span
                      style={{
                        display: 'inline-block',
                        width: '12px',
                        height: '12px',
                        marginRight: '6px',
                        verticalAlign: '-1px',
                        border: '1px solid #e8e8e8',
                        borderRadius: '2px',
                        backgroundColor: item.dark,
                      }}
                    ></span>
                    {item.dark}
                  </td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>使用规范</h3>
        <ul>
          <li>主色用于主操作与关键状态，单屏内主色元素不宜超过 3 处。</li>
          <li>语义色只表达状态，不用于装饰性大色块，避免语义被稀释。</li>
          <li>同一语义在深浅主题中保持色相一致，仅调整明度与背景透明度。</li>
          <li>彩色背景上优先使用白色或深色文本，需实测对比度达到 4.5:1。</li>
          <li>禁止在业务代码中硬编码色值，统一引用 <code>--zdy-*</code> 令牌。</li>
        </ul>
      </div>
    </section>
  );
};

export default DesignColorPage;
