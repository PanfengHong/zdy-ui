import Icon from '../../components/shared/Icon/Icon';
import type { IconType } from '../../components/shared/Icon/types';

const sizeSpecs = [
  { size: 'xs', value: '12px', usage: '表格内辅助标记、角标' },
  { size: 'sm', value: '16px', usage: '与正文并排、输入框前后缀' },
  { size: 'md', value: '20px', usage: '默认尺寸、工具栏操作' },
  { size: 'lg', value: '24px', usage: '独立操作按钮、导航图标' },
  { size: 'xl', value: '32px', usage: '空状态、结果页、强调入口' },
];

const iconGroups: { title: string; items: IconType[] }[] = [
  {
    title: '操作与编辑',
    items: ['add', 'delete', 'edit', 'save', 'copy', 'download', 'upload', 'search', 'more', 'more-vertical', 'drag', 'redo', 'undo'],
  },
  {
    title: '状态与提示',
    items: ['circle-check', 'circle-x', 'circle-exclamation-point', 'circle-question-mark', 'info', 'loading', 'spin', 'bell'],
  },
  {
    title: '导航与方向',
    items: ['arrow-up', 'arrow-down', 'arrow-left', 'arrow-right', 'chevron-up', 'chevron-down', 'chevron-left', 'chevron-right', 'chevrons-up', 'chevrons-down', 'chevrons-left', 'chevrons-right', 'menu', 'home', 'log-in', 'log-out'],
  },
  {
    title: '内容与媒体',
    items: ['file', 'folder', 'folder-open', 'image', 'camera', 'code', 'message', 'mail', 'calendar', 'clock'],
  },
  {
    title: '通用对象',
    items: ['user', 'users', 'star', 'heart', 'thumbs-up', 'thumbs-down', 'settings', 'lock', 'lock-open', 'eye', 'eye-off', 'cart', 'shop', 'package'],
  },
  {
    title: '设备与布局',
    items: ['monitor', 'smartphone', 'qr-code', 'scan', 'id-card', 'component', 'palette', 'sun', 'moon', 'layers', 'layout-dashboard', 'layout-grid', 'layout-list', 'phone', 'maximize', 'minimize', 'panel-left-close', 'panel-left-open', 'github'],
  },
];

const DesignIconsPage = () => {
  return (
    <section className="design-section">
      <h2>图标</h2>
      <div className="design-content">
        <p>
          图标统一采用线性风格，基于 24 网格、2px 描边绘制，颜色继承 <code>currentColor</code>，
          可通过 <code>color</code> 属性或父级文本颜色控制。
        </p>

        <h3>尺寸</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>尺寸</th>
                <th>像素</th>
                <th>使用场景</th>
              </tr>
            </thead>
            <tbody>
              {sizeSpecs.map((item) => (
                <tr key={item.size}>
                  <td>
                    <code>{item.size}</code>
                  </td>
                  <td>{item.value}</td>
                  <td>{item.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>图标一览</h3>
        {iconGroups.map((group) => (
          <div key={group.title}>
            <h4>{group.title}</h4>
            <div className="design-icon-grid">
              {group.items.map((type) => (
                <div className="design-icon-item" key={type}>
                  <Icon type={type} size="md" />
                  <span>{type}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <h3>使用规范</h3>
        <ul>
          <li>仅图标按钮必须提供 <code>aria-label</code>，保证读屏可识别。</li>
          <li>图标与文字并排时，优先使用 <code>sm</code>（16px）或 14px 数字尺寸，视觉重量与正文一致。</li>
          <li>图标不单独承担关键操作，必要时配合 Tooltip 或可见文案。</li>
          <li>禁用态通过 <code>color: var(--zdy-text-color-disabled)</code> 弱化，不只依赖透明度。</li>
          <li>加载类图标使用 <code>spin</code> 属性，并提供对应的文字提示。</li>
        </ul>

        <pre className="design-code">
          <code>{`<Icon type="search" size="sm" />
<Icon type="loading" size="md" spin />
<Icon type="delete" size="lg" color="var(--zdy-color-error)" />`}</code>
        </pre>
      </div>
    </section>
  );
};

export default DesignIconsPage;
