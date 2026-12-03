const platformSpecs = [
  { item: '正文字号', pc: '14px', mobile: '16px' },
  { item: '控件高度', pc: '28 / 32 / 36 / 40px', mobile: '36 / 44 / 56px' },
  { item: '可点击区域', pc: '鼠标精确操作，最小 24×24px', mobile: '不小于 44×44px' },
  { item: '状态反馈', pc: 'Hover、Focus、Active', mobile: '按压、滑动、长按' },
  { item: '弹层形式', pc: 'Dialog、Dropdown、Drawer', mobile: 'ActionSheet、Dialog、Drawer' },
  { item: '轻提示', pc: 'Message、Notification', mobile: 'Toast、MMessage' },
  { item: '导航形态', pc: '顶部栏 + 侧边栏', mobile: '顶部导航栏 + 底部标签' },
  { item: '数据密度', pc: '表格、紧凑列表', mobile: '卡片列表、单列信息流' },
];

const DesignPlatformPage = () => {
  return (
    <section className="design-section">
      <h2>平台适配</h2>
      <div className="design-content">
        <p>
          PC 与移动端共享同一套设计令牌与语义，但输入方式、屏幕空间与使用场景不同。
          适配的目标是「信息架构一致，交互方式贴合平台习惯」，而不是把桌面布局等比缩小。
        </p>

        <h3>差异对照</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>PC</th>
                <th>移动端</th>
              </tr>
            </thead>
            <tbody>
              {platformSpecs.map((item) => (
                <tr key={item.item}>
                  <td>{item.item}</td>
                  <td>{item.pc}</td>
                  <td>{item.mobile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>断点策略</h3>
        <ul>
          <li><code>768px</code> 作为基础分界：以下按移动端布局，以上按 PC 布局。</li>
          <li>组件级栅格断点为 576 / 768 / 992 / 1200，用于列数与留白的渐进调整。</li>
          <li>窄窗口下优先折叠次要信息（如侧边栏、辅助列），保留主任务路径。</li>
        </ul>

        <h3>一致性原则</h3>
        <div className="design-card-grid">
          <div className="design-card">
            <h4>语义一致</h4>
            <p>同一功能在两端使用相同名称与信息层级，降低跨端学习成本。</p>
          </div>
          <div className="design-card">
            <h4>交互贴合</h4>
            <p>PC 保留悬停与右键能力；移动端利用滑动、长按与底部操作面板。</p>
          </div>
          <div className="design-card">
            <h4>触控优先</h4>
            <p>移动端所有可点击元素保证 44px 热区，图标按钮不得小于该尺寸。</p>
          </div>
          <div className="design-card">
            <h4>性能意识</h4>
            <p>移动端减少首屏资源与动画数量，长列表使用分页或虚拟滚动。</p>
          </div>
        </div>

        <h3>双端复用建议</h3>
        <ul>
          <li>优先复用业务逻辑与数据层，视图层按平台分别实现。</li>
          <li>PC 的表格在移动端改为卡片列表，保留关键字段与主操作。</li>
          <li>确认类操作两端都使用模态；移动端可将多选项操作收纳进 ActionSheet。</li>
          <li>不要依赖 Hover 传递关键信息，移动端不存在悬停态。</li>
        </ul>
      </div>
    </section>
  );
};

export default DesignPlatformPage;
