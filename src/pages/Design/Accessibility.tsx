const keyboardSpecs = [
  { key: 'Tab / Shift + Tab', action: '在可聚焦元素之间移动', note: '焦点顺序应与视觉顺序一致' },
  { key: 'Enter', action: '触发按钮、链接、输入框提交', note: '表单最后一个输入框按 Enter 应提交' },
  { key: 'Space', action: '切换勾选、触发按钮', note: '复选框、开关优先响应空格' },
  { key: 'Esc', action: '关闭弹层、取消当前操作', note: '对话框、下拉、抽屉统一支持' },
  { key: '方向键', action: '在选项组内移动', note: '单选、页签、树、级联选择器' },
];

const contrastSpecs = [
  { item: '正文文本', requirement: '≥ 4.5:1', note: '14px 及以上常规字重' },
  { item: '大号文本', requirement: '≥ 3:1', note: '18px 以上或 14px 加粗' },
  { item: '图标与边框', requirement: '≥ 3:1', note: '作为交互元素边界时必须满足' },
  { item: '禁用态', requirement: '不强制', note: '但需保持可辨识，避免完全不可读' },
];

const ariaCode = `// 图标按钮需要可访问名称
<button aria-label="关闭对话框">
  <Icon type="close" size="sm" />
</button>

// 展开状态与关联区域
<button aria-expanded={open} aria-controls="panel-content">查看代码</button>

// 异步提示使用 live region
<div role="status" aria-live="polite">{message}</div>`;

const DesignAccessibilityPage = () => {
  return (
    <section className="design-section">
      <h2>可访问性</h2>
      <div className="design-content">
        <p>
          可访问性确保所有用户都能完成核心任务，包括键盘用户、读屏用户以及存在视觉或前庭敏感的用户。
          组件层面已内置基础能力，业务使用仍需遵循以下规范。
        </p>

        <h3>键盘操作</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>按键</th>
                <th>行为</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              {keyboardSpecs.map((item) => (
                <tr key={item.key}>
                  <td>
                    <code>{item.key}</code>
                  </td>
                  <td>{item.action}</td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>语义与读屏</h3>
        <pre className="design-code">
          <code>{ariaCode}</code>
        </pre>
        <ul>
          <li>仅图标按钮必须提供 <code>aria-label</code>，名称描述动作而不是图形。</li>
          <li>弹层触发器使用 <code>aria-expanded</code>、<code>aria-controls</code> 描述展开关系。</li>
          <li>动态提示使用 <code>role="status"</code> 或 <code>aria-live="polite"</code>，避免打断当前朗读。</li>
          <li>禁用元素使用 <code>aria-disabled</code>，保留焦点可发现性。</li>
        </ul>

        <h3>对比度</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>内容</th>
                <th>最低要求</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              {contrastSpecs.map((item) => (
                <tr key={item.item}>
                  <td>{item.item}</td>
                  <td>{item.requirement}</td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>焦点与动效</h3>
        <ul>
          <li>所有可交互元素必须有可见焦点环，统一使用 <code>:focus-visible</code>，避免鼠标点击也出现描边。</li>
          <li>禁止使用 <code>outline: none</code> 而不提供替代焦点样式。</li>
          <li>开启「减少动态效果」时，过渡与动画应降级为即时切换；移动端 Toast、Drawer、Message、Skeleton、Progress 等组件已内置 <code>prefers-reduced-motion</code> 处理。</li>
          <li>移动端可点击区域不小于 44×44px，图标按钮通过透明热区扩展。</li>
        </ul>

        <div className="design-note">
          推荐在开发阶段使用键盘走查每个页面：断开鼠标，仅用 Tab、Enter、Esc 完成一次完整任务。
        </div>
      </div>
    </section>
  );
};

export default DesignAccessibilityPage;
