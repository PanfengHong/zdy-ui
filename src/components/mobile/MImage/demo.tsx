/* eslint-disable react-refresh/only-export-components */
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MImage from './MImage';

const landscapeImage =
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=misty%20mountain%20lake%20at%20sunrise%2C%20photorealistic%20landscape%20photography&image_size=landscape_4_3';
const workspaceImage =
  'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimal%20modern%20workspace%20with%20laptop%20and%20plants%2C%20soft%20daylight&image_size=landscape_4_3';
// 使用内联 SVG 作为图片组，避免依赖外部生成服务，保证 demo 中三张图始终可切换。
const galleryImage = (label: string, from: string, to: string) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${from}" />
          <stop offset="1" stop-color="${to}" />
        </linearGradient>
      </defs>
      <rect width="960" height="640" fill="url(#g)" />
      <circle cx="760" cy="150" r="90" fill="#fff" opacity="0.28" />
      <text x="60" y="560" fill="#fff" font-family="sans-serif" font-size="72" font-weight="700">${label}</text>
    </svg>`
  )}`;

const galleryLabels = ['Mountain', 'Workspace', 'City'];
const galleryImages = [
  galleryImage(galleryLabels[0], '#1677ff', '#36cfc9'),
  galleryImage(galleryLabels[1], '#52c41a', '#a0d911'),
  galleryImage(galleryLabels[2], '#722ed1', '#eb2f96')
];

const MImageListDemo = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
    {galleryImages.map((src, index) => (
      <div key={src}>
        <MImage
          src={src}
          alt={galleryLabels[index]}
          previewSrcList={galleryImages}
          width="100%"
          height={90}
          radius={8}
          preview
          inline
        />
        <p className="mdemo-tip">{galleryLabels[index]}</p>
      </div>
    ))}
  </div>
);

const MImageMethodDemo = () => (
  <div className="mdemo-stack">
    <div style={{ display: 'flex', gap: 8 }}>
      <MButton onClick={() => MImage.show(galleryImages[2])}>显示单图</MButton>
      <MButton onClick={() => MImage.show(galleryImages, 1)}>显示图片数组</MButton>
      <MButton onClick={() => MImage.close()}>关闭预览</MButton>
    </div>
  </div>
);

const mImageDemo: DemoConfig = {
  intro:
    '移动端图片组件用于展示图像资源，支持加载占位、失败兜底、object-fit 填充模式、圆角、图片列表预览、左右拖拽切换，以及直接调用 MImage.show 显示单图或图片数组。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 width / height 设置容器尺寸，preview 开启点击预览大图。',
      code: `<MImage
  src={url}
  alt="山间湖泊"
  width="100%"
  height={150}
  preview
/>`,
      render: (
        <div className="mdemo-stack">
          <MImage
            src={landscapeImage}
            alt="山间湖泊"
            width="100%"
            height={150}
            preview
            inline
          />
          <p className="mdemo-tip">点击图片可全屏预览，点击遮罩或关闭按钮退出</p>
        </div>
      )
    },
    {
      title: '圆角与填充模式',
      desc: 'radius 自定义圆角，fit 对应 CSS object-fit，contain 完整显示。',
      code: `<MImage src={url} width="100%" height={120} radius={16} fit="contain" />`,
      render: (
        <div className="mdemo-stack">
          <MImage
            src={workspaceImage}
            alt="工作台"
            width="100%"
            height={120}
            radius={16}
            fit="contain"
            inline
          />
        </div>
      )
    },
    {
      title: '图片列表预览',
      desc: '以图片列表展示多张图片；点击任一图片在手机模拟框内预览，可左右拖拽或点击按钮切换，到边界停止。',
      code: `const gallery = [url1, url2, url3];

{gallery.map((src, index) => (
  <MImage
    key={src}
    src={src}
    previewSrcList={gallery}
    preview
    inline
  />
))}`,
      render: <MImageListDemo />
    },
    {
      title: '方法调用',
      desc: '直接调用 MImage.show 显示单图或图片数组，MImage.close 关闭预览，无需预先渲染组件实例。',
      code: `import MImage from '@zdy-design/mobile/MImage';

MImage.show(url);
MImage.show(gallery, 1);
MImage.close();`,
      render: <MImageMethodDemo />
    },
    {
      title: '加载失败',
      desc: '未提供 src 或加载失败时只展示 fallback 内容，不再叠加加载中提示。',
      code: `<MImage width="100%" height={120} fallback="图片加载失败" />`,
      render: (
        <div className="mdemo-stack">
          <MImage width="100%" height={120} fallback="图片加载失败" inline />
        </div>
      )
    }
  ],
  api: [
    { prop: 'src', desc: '图片地址', type: 'string', default: '-' },
    { prop: 'alt', desc: '图片描述', type: 'string', default: "''" },
    { prop: 'width', desc: '容器宽度，数字按 px 处理', type: 'number | string', default: '-' },
    { prop: 'height', desc: '容器高度，数字按 px 处理', type: 'number | string', default: '-' },
    { prop: 'fit', desc: '图片填充模式', type: "'fill' | 'contain' | 'cover' | 'none' | 'scale-down'", default: "'cover'" },
    { prop: 'radius', desc: '圆角，数字按 px 处理', type: 'number | string', default: '-' },
    { prop: 'lazy', desc: '是否懒加载', type: 'boolean', default: 'false' },
    { prop: 'preview', desc: '是否点击预览大图', type: 'boolean', default: 'false' },
    { prop: 'previewSrcList', desc: '预览大图组，传入后预览层支持拖拽 / 按钮 / 键盘切换', type: 'string[]', default: '-' },
    { prop: 'inline', desc: '预览层内联，铺满最近定位父级（预览场景）', type: 'boolean', default: 'false' },
    { prop: 'placeholder', desc: '加载中占位内容', type: 'ReactNode', default: "'加载中'" },
    { prop: 'fallback', desc: '加载失败内容', type: 'ReactNode', default: "'加载失败'" },
    { prop: 'MImage.show(source, index?)', desc: '静态方法：显示单图或图片数组，无需组件实例', type: 'string | string[]', default: '-' },
    { prop: 'MImage.close()', desc: '静态方法：关闭当前预览', type: '() => void', default: '-' },
    { prop: 'onLoad', desc: '图片加载完成回调', type: 'function', default: '-' },
    { prop: 'onError', desc: '图片加载失败回调', type: 'function', default: '-' },
    { prop: 'onClick', desc: '点击回调', type: 'function', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mImageDemo;
