const buttonCopy = [
  { scene: '提交表单', prefer: '保存 / 提交', avoid: '确定、OK、好了' },
  { scene: '删除数据', prefer: '删除', avoid: '处理、操作' },
  { scene: '取消流程', prefer: '取消', avoid: '返回、关闭（语义不同）' },
  { scene: '危险确认', prefer: '删除并退出', avoid: '是 / 否' },
  { scene: '引导创建', prefer: '新建项目', avoid: '点击这里' },
];

const badExamples = [
  { bad: '操作失败', good: '保存失败，请检查网络后重试', reason: '说明对象、原因与下一步' },
  { bad: '确定要删除吗？', good: '删除后该规则将立即失效，且无法恢复', reason: '说明后果而不是重复问题' },
  { bad: '暂无数据', good: '还没有监控规则，新建后可开始接收告警', reason: '说明原因并提供行动' },
  { bad: '请输入正确的内容', good: '手机号需为 11 位数字', reason: '指出具体字段与规则' },
];

const DesignMicrocopyPage = () => {
  return (
    <section className="design-section">
      <h2>文案</h2>
      <div className="design-content">
        <p>
          文案是界面的一部分。好的文案让用户知道当前发生了什么、系统期待什么，以及下一步该做什么。
        </p>

        <h3>基本原则</h3>
        <ul>
          <li><strong>说动作，不说控件</strong>：按钮使用动词，避免「确定」「是」这类无信息量的词。</li>
          <li><strong>说结果，不说过程</strong>：优先描述对用户的影响，例如「已暂停接收通知」。</li>
          <li><strong>术语一致</strong>：同一对象在全站保持同一称呼，不混用「项目 / 工程 / 应用」。</li>
          <li><strong>用户视角</strong>：使用用户能理解的语言，避免暴露内部实现或错误码。</li>
        </ul>

        <h3>按钮用词</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>场景</th>
                <th>推荐</th>
                <th>避免</th>
              </tr>
            </thead>
            <tbody>
              {buttonCopy.map((item) => (
                <tr key={item.scene}>
                  <td>{item.scene}</td>
                  <td>{item.prefer}</td>
                  <td>{item.avoid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>错误与提示</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>不推荐</th>
                <th>推荐</th>
                <th>原因</th>
              </tr>
            </thead>
            <tbody>
              {badExamples.map((item) => (
                <tr key={item.bad}>
                  <td>{item.bad}</td>
                  <td>{item.good}</td>
                  <td>{item.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>格式规范</h3>
        <div className="design-card-grid">
          <div className="design-card">
            <h4>标点与省略</h4>
            <p>中文使用全角标点；加载与进行中统一使用「…」，不使用三个英文句点。</p>
          </div>
          <div className="design-card">
            <h4>数字与单位</h4>
            <p>数字与单位之间保留空格，如「12 MB」；千分位使用逗号，如「12,345」。</p>
          </div>
          <div className="design-card">
            <h4>日期与时间</h4>
            <p>日期统一 YYYY-MM-DD，时间使用 24 小时制 HH:mm；跨时区需明确标注。</p>
          </div>
          <div className="design-card">
            <h4>截断与展开</h4>
            <p>单行截断使用省略号并提供完整内容入口；不要截断关键操作文案。</p>
          </div>
        </div>

        <div className="design-note">
          文案修改后需同步检查翻译与长度：同一句话在不同语言下可能膨胀 30% 以上，布局要预留空间。
        </div>
      </div>
    </section>
  );
};

export default DesignMicrocopyPage;
