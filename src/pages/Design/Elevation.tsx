const layers = [
  { level: '页面内容', zIndex: '1–10', note: '常规文档流内容，不主动设置层级' },
  { level: '固定导航', zIndex: '100–200', note: '顶部栏、侧边栏、吸顶表头' },
  { level: '下拉与气泡', zIndex: '1000', note: 'Dropdown、Tooltip 等跟随触发元素的浮层' },
  { level: '对话框', zIndex: '1000', note: 'Modal、Dialog，必须带遮罩阻断背景操作' },
  { level: '全局消息', zIndex: '1010', note: 'Message、Notification、Toast，始终位于最上层' },
];

const shadowSpecs = [
  { name: 'sm', usage: '卡片、列表项悬浮', token: '--zdy-shadow-sm' },
  { name: 'base', usage: '下拉面板、浮层', token: '--zdy-shadow-base' },
  { name: 'md', usage: '对话框、抽屉', token: '--zdy-shadow-md' },
  { name: 'primary', usage: '主按钮悬停强调', token: '--zdy-shadow-primary' },
];

const DesignElevationPage = () => {
  return (
    <section className="design-section">
      <h2>层级与浮层</h2>
      <div className="design-content">
        <p>
          层级用于表达元素在 Z 轴上的前后关系。层级越高，越接近用户视线焦点，同时需要越强的阴影与遮罩支撑。
        </p>

        <h3>层级分配</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>层级</th>
                <th>z-index</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              {layers.map((item) => (
                <tr key={item.level}>
                  <td>{item.level}</td>
                  <td>
                    <code>{item.zIndex}</code>
                  </td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>阴影与层级对应</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>阴影</th>
                <th>使用场景</th>
                <th>令牌</th>
              </tr>
            </thead>
            <tbody>
              {shadowSpecs.map((item) => (
                <tr key={item.name}>
                  <td>
                    <code>{item.name}</code>
                  </td>
                  <td>{item.usage}</td>
                  <td>
                    <code>{item.token}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>浮层规范</h3>
        <ul>
          <li>遮罩统一使用 <code>rgba(15, 23, 42, 0.45)</code>，阻挡背景交互并弱化视觉焦点。</li>
          <li>对话框内再次打开下拉或选择器时，需在对话框 z-index 基础上递增，避免被遮罩盖住。</li>
          <li>全局消息不参与业务层级计算，始终置顶，且不阻断操作。</li>
          <li>同一时刻只允许一个模态对话框；需要叠层时优先改为抽屉或分步流程。</li>
          <li>层级通过令牌与组件属性控制，禁止在业务样式中随意写 <code>z-index: 9999</code>。</li>
        </ul>

        <div className="design-note">
          阴影用于暗示浮层高度，层级越高阴影越扩散。不要同时使用重阴影和大面积边框，两者叠加会让边界显得脏。
        </div>
      </div>
    </section>
  );
};

export default DesignElevationPage;
