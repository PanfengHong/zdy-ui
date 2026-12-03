const stateSpecs = [
  {
    name: '默认 Default',
    visual: '边框使用中性色，文字为常规文本色',
    trigger: '无交互',
    token: '--zdy-border-color / --zdy-text-color',
  },
  {
    name: '悬停 Hover',
    visual: '边框与文字转为主色，主按钮叠加主色投影',
    trigger: '鼠标移入',
    token: '--zdy-color-primary / --zdy-shadow-primary-sm',
  },
  {
    name: '按下 Active',
    visual: '主色加深，部分组件叠加浅主色背景',
    trigger: '鼠标或手指按下',
    token: '--zdy-color-primary-active',
  },
  {
    name: '聚焦 Focus',
    visual: '2px 可见焦点环，颜色由 --ring 决定',
    trigger: '键盘 Tab 或程序聚焦',
    token: '--ring',
  },
  {
    name: '禁用 Disabled',
    visual: '文字与背景弱化，不响应任何交互',
    trigger: '不可用状态',
    token: '--zdy-text-color-disabled / --zdy-bg-hover',
  },
  {
    name: '加载 Loading',
    visual: '保留控件宽度，内容替换为旋转图标',
    trigger: '提交或异步等待',
    token: 'Icon spin',
  },
  {
    name: '选中 Selected',
    visual: '浅主色背景 + 主色边框或文字',
    trigger: '选中后保持',
    token: '--zdy-color-primary-light',
  },
];

const timingSpecs = [
  { name: '颜色、边框反馈', duration: '0.2s', easing: 'ease', note: '按钮、输入框、列表项等常规状态变化' },
  { name: '展开与收起', duration: '0.22–0.3s', easing: 'ease 或 cubic-bezier(0.2, 0.8, 0.2, 1)', note: '折叠面板、抽屉、弹层' },
  { name: '按压反馈', duration: '0.1s', easing: 'ease', note: '移动端页签、卡片按压' },
];

const demoStates = [
  { name: '默认', className: 'design-state' },
  { name: '悬停', className: 'design-state design-state--hover' },
  { name: '按下', className: 'design-state design-state--active' },
  { name: '聚焦', className: 'design-state design-state--focus' },
  { name: '选中', className: 'design-state design-state--selected' },
  { name: '加载中', className: 'design-state design-state--loading' },
  { name: '禁用', className: 'design-state design-state--disabled' },
];

const DesignInteractionPage = () => {
  return (
    <section className="design-section">
      <h2>交互状态</h2>
      <div className="design-content">
        <p>
          所有可交互元素都应具备完整、可预期的状态反馈。状态变化不仅影响视觉，也决定用户是否确认操作已被接收。
        </p>

        <h3>状态定义</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>状态</th>
                <th>视觉表现</th>
                <th>触发方式</th>
                <th>参考令牌</th>
              </tr>
            </thead>
            <tbody>
              {stateSpecs.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.visual}</td>
                  <td>{item.trigger}</td>
                  <td>
                    <code>{item.token}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>状态示例</h3>
        <div className="design-demo">
          <div className="design-state-demo">
            {demoStates.map((item) => (
              <div className={item.className} key={item.name}>
                {item.name}
              </div>
            ))}
          </div>
        </div>

        <h3>过渡时长</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>场景</th>
                <th>时长</th>
                <th>缓动</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              {timingSpecs.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.duration}</td>
                  <td>
                    <code>{item.easing}</code>
                  </td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>使用规范</h3>
        <ul>
          <li>状态不能只依赖颜色区分，需结合边框、图标或文案，满足色弱用户识别。</li>
          <li>禁用状态必须同时移除事件响应与视觉强调，避免「看起来可点但点击无反应」。</li>
          <li>加载状态要保留原控件尺寸，防止布局跳动；长时间操作需提供可取消或进度反馈。</li>
          <li>键盘聚焦必须可见，组件统一使用 <code>:focus-visible</code>，避免鼠标点击出现焦点环。</li>
        </ul>

        <div className="design-note">
          动效需尊重系统设置：当用户开启「减少动态效果」时，过渡应降级为即时显示，具体见「可访问性」页面。
        </div>
      </div>
    </section>
  );
};

export default DesignInteractionPage;
