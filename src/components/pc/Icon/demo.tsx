import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Message from '../Message';
import Icon from './Icon';
import type { IconSizeType, IconType } from './types';

const sizeArr: (IconSizeType | number)[] = ['xs', 'sm', 'md', 'lg', 'xl', 64];

const colorArr: string[] = ['#2587ff', '#52c41a', '#faad14', '#ff4d4f'];

const baseIcons: IconType[] = ['user', 'home', 'delete', 'search', 'save', 'settings', 'edit', 'add', 'close', 'check'];

const arrowIcons: IconType[] = [
  'arrow-up',
  'arrow-down',
  'arrow-left',
  'arrow-right',
  'chevron-up',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'chevrons-up',
  'chevrons-down',
  'chevrons-left',
  'chevrons-right',
];

const statusIcons: IconType[] = [
  'circle-check',
  'circle-x',
  'circle-exclamation-point',
  'circle-question-mark',
  'info',
];

const featureIcons: IconType[] = [
  'users',
  'bell',
  'star',
  'heart',
  'thumbs-up',
  'thumbs-down',
  'spin',
  'loading',
  'github',
  'upload',
  'download',
  'message',
  'cart',
  'shop',
  'monitor',
  'smartphone',
  'qr-code',
  'scan',
  'id-card',
  'component',
  'palette',
  'sun',
  'moon',
  'package',
  'eye',
  'eye-off',
  'mail',
  'menu',
  'drag',  'calendar',
  'phone',
  'log-out',
  'log-in',
  'clock',
  'copy',
  'lock',
  'lock-open',
  'image',
  'file',
  'code',
  'folder',
  'folder-open',
  'layers',
  'layout-dashboard',
  'layout-grid',
  'layout-list',
  'panel-left-close',
  'panel-left-open',
  'minimize',
  'maximize',
  'camera',
  'redo',
  'undo',
];

const filledIcons: IconType[] = [
  'star',
  'heart',
  'bell',
  'user',
  'users',
  'home',
  'message',
  'cart',
  'shop',
  'package',
  'folder',
  'file',
  'phone',
  'moon',
  'sun',
];

const statusFilledIcons: IconType[] = [
  'circle-check',
  'circle-x',
  'circle-exclamation-point',
  'circle-question-mark',
  'info',
];

const lineIcons: IconType[] = ['add', 'close', 'check', 'search', 'edit', 'save'];

const copyWithTextarea = (text: string) => {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
};

const writeClipboard = async (text: string) => {
  // 先同步尝试，保留点击产生的用户手势上下文；Clipboard API 被拒时也能复制
  if (copyWithTextarea(text)) {
    return true;
  }

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  return false;
};

const copyIconName = async (name: string) => {
  const copied = await writeClipboard(name);
  if (copied) {
    Message.success(`已复制图标名：${name}`);
  } else {
    Message.error('复制失败，请手动复制');
  }
};

interface IconCellOptions {
  key: string | number;
  icon: IconType;
  label: string;
  size?: IconSizeType | number;
  color?: string;
  filled?: boolean;
}

const renderIconCell = ({ key, icon, label, size, color, filled }: IconCellOptions) => (
  <button
    key={key}
    type="button"
    className="icon-group-item icon-group-item--clickable"
    title={`点击复制图标名 ${icon}`}
    onClick={() => {
      void copyIconName(icon);
    }}
  >
    <Icon type={icon} size={size} color={color} filled={filled} />
    <span className="icon-group-item-label">{label}</span>
  </button>
);

const renderStaticCell = ({ key, icon, label, size, color, filled }: IconCellOptions) => (
  <div key={key} className="icon-group-item">
    <Icon type={icon} size={size} color={color} filled={filled} />
    <span className="icon-group-item-label">{label}</span>
  </div>
);

const iconDemo: DemoConfig = {
  intro:
    'Icon 的图标统一由 Lucide（lucide-react，按需引入）渲染，type 与 Lucide 图标名保持一致；部分类型保留语义化别名，如delete → Trash；项目内自研图标由组件内的 localIcons 本地 SVG 实现兜底，如github，调用方无需区分具体来源。开启 filled 后，支持填充的图标渲染为实心，状态图标填充后内部符号镂空，不支持的图标保持原有线性样式，无需引入额外的实心图标资源。',
  demos: [
    {
      title: '基础图标',
      code: `<Icon type="user" />\n<Icon type="home" />\n<Icon type="add" />\n<Icon type="delete" />\n<Icon type="close" />\n<Icon type="edit" />\n<Icon type="search" />\n<Icon type="save" />`,
      render: (
        <>
          <div className="icon-group">
            <div className="icon-group-content">
              {baseIcons.map((icon: IconType) => renderIconCell({ key: icon, icon, label: icon }))}
            </div>
          </div>
        </>
      ),
    },
    {
      title: '箭头图标',
      code: `<Icon type="arrow-up" />\n<Icon type="arrow-down" />\n<Icon type="arrow-left" />\n<Icon type="arrow-right" />\n<Icon type="chevron-up" />\n<Icon type="chevron-down" />\n<Icon type="chevron-left" />\n<Icon type="chevron-right" />\n<Icon type="chevrons-up" />\n<Icon type="chevrons-down" />\n<Icon type="chevrons-left" />\n<Icon type="chevrons-right" />`,
      render: (
        <>
          <div className="icon-group">
            <div className="icon-group-content">
              {arrowIcons.map((icon: IconType) => renderIconCell({ key: icon, icon, label: icon }))}
            </div>
          </div>
        </>
      ),
    },
    {
      title: '状态图标',
      code: `<Icon type="check" />\n<Icon type="circle-check" />\n<Icon type="circle-x" />\n<Icon type="circle-exclamation-point" />\n<Icon type="circle-question-mark" />\n<Icon type="info" />`,
      render: (
        <>
          <div className="icon-group">
            <div className="icon-group-content">
              {statusIcons.map((icon: IconType) => renderIconCell({ key: icon, icon, label: icon }))}
            </div>
          </div>
        </>
      ),
    },
    {
      title: '功能图标',
      code: `<Icon type="bell" />\n<Icon type="star" />\n<Icon type="heart" />\n<Icon type="settings" />\n<Icon type="upload" />\n<Icon type="message" />\n<Icon type="cart" />\n<Icon type="shop" />`,
      render: (
        <>
          <div className="icon-group">
            <div className="icon-group-content">
              {featureIcons.map((icon: IconType) => renderIconCell({ key: icon, icon, label: icon }))}
            </div>
          </div>
        </>
      ),
    },
    {
      title: '实心图标',
      code: `// 闭合轮廓图标填充为实心\n<Icon type="star" filled />\n<Icon type="heart" filled />\n<Icon type="bell" filled />\n\n// 状态图标：实心圆形 + 内部符号镂空\n<Icon type="circle-check" filled />\n<Icon type="circle-x" filled />\n\n// 不支持的图标保持线性\n<Icon type="add" filled />\n<Icon type="check" filled />`,
      render: (
        <>
          <div className="icon-group">
            <div className="icon-group-title">闭合图标填充</div>
            <div className="icon-group-content">
              {filledIcons.map((icon: IconType) =>
                renderIconCell({ key: icon, icon, label: icon, filled: true }),
              )}
            </div>
          </div>
          <div className="icon-group" style={{ marginTop: 20 }}>
            <div className="icon-group-title">状态图标（内部镂空）</div>
            <div className="icon-group-content">
              {statusFilledIcons.map((icon: IconType) =>
                renderIconCell({ key: icon, icon, label: icon, filled: true }),
              )}
            </div>
          </div>
          <div className="icon-group" style={{ marginTop: 20 }}>
            <div className="icon-group-title">不支持填充（保持线性）</div>
            <div className="icon-group-content">
              {lineIcons.map((icon: IconType) =>
                renderIconCell({ key: icon, icon, label: icon, filled: true }),
              )}
            </div>
          </div>
        </>
      ),
    },
    {
      title: '图标尺寸',
      code: `<Icon type="add" size="xs" />\n<Icon type="add" size="sm" />\n<Icon type="add" size="md" />\n<Icon type="add" size="lg" />\n<Icon type="add" size="xl" />\n<Icon type="add" size={64} />`,
      render: (
        <>
          <div className="icon-group">
            <div className="icon-group-content">
              {sizeArr.map((size?: IconSizeType | number) =>
                renderStaticCell({
                  key: size ?? 'md',
                  icon: 'add',
                  size,
                  label: typeof size === 'number' ? `${size}px` : `${size}`,
                }),
              )}
            </div>
          </div>
        </>
      ),
    },
    {
      title: '图标颜色',
      code: `<Icon type="add" color="#2587ff" />\n<Icon type="add" color="#52c41a" />\n<Icon type="add" color="#faad14" />\n<Icon type="add" color="#ff4d4f" />`,
      render: (
        <>
          <div className="icon-group">
            <div className="icon-group-content">
              {colorArr.map((color: string) => renderStaticCell({ key: color, icon: 'add', color, label: color }))}
            </div>
          </div>
        </>
      ),
    },
  ],
  api: [
    {
      prop: 'type',
      desc: '图标名称，与 Lucide 图标名对齐（如 circle-check），部分为语义化别名（如 delete）',
      type: 'IconType',
      default: 'add',
    },
    {
      prop: 'size',
      desc: '图标尺寸，支持 xs / sm / md / lg / xl 或像素数值',
      type: 'IconSizeType | number',
      default: 'md',
    },
    { prop: 'color', desc: '图标颜色，未设置时继承父级 color', type: 'string', default: 'inherit' },
    { prop: 'spin', desc: '是否旋转，常用于加载状态', type: 'boolean', default: 'false' },
    {
      prop: 'filled',
      desc: '实心风格：普通图标实心填充，状态图标填充后内部符号镂空，不支持填充的保持线性',
      type: 'boolean',
      default: 'false',
    },
  ],
};

export default iconDemo;
