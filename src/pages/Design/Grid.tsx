const breakpoints = [
  { alias: 'xs', range: '< 576px', note: '移动端竖屏，默认单列' },
  { alias: 'sm', range: '≥ 576px', note: '大屏手机、小尺寸窗口' },
  { alias: 'md', range: '≥ 768px', note: '平板、双栏布局起点' },
  { alias: 'lg', range: '≥ 992px', note: '常规桌面布局' },
  { alias: 'xl', range: '≥ 1200px', note: '宽屏桌面，内容区可留白居中' },
];

const columnDemos = [
  { labels: ['24'], widths: [24] },
  { labels: ['12', '12'], widths: [12, 12] },
  { labels: ['8', '8', '8'], widths: [8, 8, 8] },
  { labels: ['6', '6', '6', '6'], widths: [6, 6, 6, 6] },
];

const DesignGridPage = () => {
  return (
    <section className="design-section">
      <h2>栅格与布局</h2>
      <div className="design-content">
        <p>
          布局基于 24 栅格系统：一行划分为 24 等份，通过 <code>span</code> 控制列宽，
          配合栅格间距保持页面节奏一致。间距以 8px 为基础单位。
        </p>

        <h3>断点</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>别名</th>
                <th>范围</th>
                <th>典型场景</th>
              </tr>
            </thead>
            <tbody>
              {breakpoints.map((item) => (
                <tr key={item.alias}>
                  <td>
                    <code>{item.alias}</code>
                  </td>
                  <td>{item.range}</td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>列分割</h3>
        <div className="design-demo">
          {columnDemos.map((row) => (
            <div className="design-column-demo" key={row.labels.join('-')}>
              {row.widths.map((width, index) => (
                <div key={`${row.labels.join('-')}-${index}`} style={{ flex: `${width} 0 0` }}>
                  {row.labels[index]}
                </div>
              ))}
            </div>
          ))}
        </div>

        <h3>布局原则</h3>
        <div className="design-card-grid">
          <div className="design-card">
            <h4>先内容，后容器</h4>
            <p>优先确定内容的分组与层级，再用栅格表达比例，避免为了对齐而强行拆分信息。</p>
          </div>
          <div className="design-card">
            <h4>对齐与留白</h4>
            <p>同一区块内的元素共用一条对齐线；区块之间用 24–32px 留白分隔，而不是加边框。</p>
          </div>
          <div className="design-card">
            <h4>响应式收敛</h4>
            <p>小屏优先单列堆叠，768px 起再启用多列；窄屏下隐藏次要列，而不是压缩全部内容。</p>
          </div>
          <div className="design-card">
            <h4>固定骨架</h4>
            <p>页面骨架保持一致：PC 端顶部栏 64px，内容区左右留白 24px；移动端单列滚动。</p>
          </div>
        </div>

        <h3>使用建议</h3>
        <ul>
          <li>表单标签与控件比例常用 8:16 或 6:18，长表单保持标签列固定宽度。</li>
          <li>卡片列表优先使用等宽多列，列间距与行间距保持同一数值。</li>
          <li>栅格只负责横向比例，纵向间距仍由间距标尺控制。</li>
        </ul>
      </div>
    </section>
  );
};

export default DesignGridPage;
