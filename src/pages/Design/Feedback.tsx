const feedbackSpecs = [
  {
    scenario: '页面首次加载',
    component: 'Skeleton / MSkeleton',
    note: '用骨架屏占位，保持结构稳定，避免整页转圈',
  },
  {
    scenario: '提交、保存、局部刷新',
    component: 'Button loading / Loading',
    note: '反馈绑定在触发元素上，保留控件尺寸，防止布局跳动',
  },
  {
    scenario: '轻量操作结果',
    component: 'Message / MToast',
    note: '自动消失，不阻断操作；同屏不超过 3 条',
  },
  {
    scenario: '需要用户确认或补充输入',
    component: 'Dialog / MDialog',
    note: '阻断式交互，必须提供明确的确认与取消',
  },
  {
    scenario: '列表或页面无数据',
    component: 'Empty / MEmpty',
    note: '说明原因并提供下一步操作，而不是只显示插画',
  },
  {
    scenario: '系统级或异步通知',
    component: 'Notification',
    note: '用于跨页面、可稍后处理的提醒，支持关闭与跳转',
  },
  {
    scenario: '全屏阻塞等待',
    component: 'Loading / MLoading',
    note: '仅在必须阻止其他操作时使用，并提供文案说明正在做什么',
  },
];

const timingSpecs = [
  { duration: '< 300ms', strategy: '不显示加载态', reason: '瞬时完成，闪现的加载反而打断感知' },
  { duration: '300ms – 1s', strategy: '轻量加载反馈', reason: '按钮 loading 或局部骨架，不改变页面结构' },
  { duration: '> 1s', strategy: '骨架屏或进度提示', reason: '让用户建立等待预期，必要时提供取消' },
];

const DesignFeedbackPage = () => {
  return (
    <section className="design-section">
      <h2>反馈与状态</h2>
      <div className="design-content">
        <p>
          反馈用于告知用户「发生了什么」以及「接下来能做什么」。选择哪种反馈取决于操作的影响范围与是否需要阻断。
        </p>

        <h3>反馈选型</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>场景</th>
                <th>推荐组件</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              {feedbackSpecs.map((item) => (
                <tr key={item.scenario}>
                  <td>{item.scenario}</td>
                  <td>{item.component}</td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>加载时机</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>耗时</th>
                <th>策略</th>
                <th>原因</th>
              </tr>
            </thead>
            <tbody>
              {timingSpecs.map((item) => (
                <tr key={item.duration}>
                  <td>{item.duration}</td>
                  <td>{item.strategy}</td>
                  <td>{item.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>空状态分类</h3>
        <div className="design-card-grid">
          <div className="design-card">
            <h4>无数据</h4>
            <p>首次使用且没有内容。提供创建入口，说明这里会出现什么。</p>
          </div>
          <div className="design-card">
            <h4>无结果</h4>
            <p>筛选或搜索后为空。提示调整条件，并提供清空筛选的操作。</p>
          </div>
          <div className="design-card">
            <h4>加载失败</h4>
            <p>区分网络错误与业务错误，给出重试按钮，而不是伪装成空数据。</p>
          </div>
          <div className="design-card">
            <h4>无权限</h4>
            <p>说明缺少的权限及申请方式，避免用户误以为功能不存在。</p>
          </div>
        </div>

        <h3>使用规范</h3>
        <ul>
          <li>同一操作只出现一种反馈，避免同时弹 Message 与 Toast。</li>
          <li>成功提示要说明对象与结果，例如「已保存 3 条规则」，避免只说「操作成功」。</li>
          <li>失败提示必须给出原因与恢复路径，长文案使用可展开的详情。</li>
          <li>不要用自动消失的轻提示承载必须阅读的信息。</li>
        </ul>
      </div>
    </section>
  );
};

export default DesignFeedbackPage;
