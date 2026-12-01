/* eslint-disable react-refresh/only-export-components */
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Button from '../Button/Button';
import Image from './Image';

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

const ImageListDemo = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 160px)', gap: 12 }}>
    {galleryImages.map((src, index) => (
      <div key={src}>
        <Image
          src={src}
          alt={galleryLabels[index]}
          previewSrcList={galleryImages}
          width={160}
          height={110}
          preview
        />
        <span style={{ display: 'block', marginTop: 4, color: '#8c8c8c', fontSize: 12 }}>
          {galleryLabels[index]}
        </span>
      </div>
    ))}
  </div>
);

const ImageMethodDemo = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <Button onClick={() => Image.show(galleryImages[2])}>显示单图</Button>
    <Button onClick={() => Image.show(galleryImages, 1)}>显示图片数组</Button>
    <Button onClick={() => Image.close()}>关闭预览</Button>
  </div>
);

const imageDemo: DemoConfig = {
  intro:
    '图片组件用于展示图像资源，支持加载占位、失败兜底、object-fit 填充模式、懒加载、图片列表预览，以及直接调用 Image.show 显示单图或图片数组。',
  demos: [
    {
      title: '基础用法',
      desc: '通过 width / height 设置容器尺寸，preview 开启点击预览。',
      code: `<Image
  src={url}
  alt="山间湖泊"
  width={260}
  height={170}
  preview
/>`,
      render: (
        <Image
          src={landscapeImage}
          alt="山间湖泊"
          width={260}
          height={170}
          preview
        />
      )
    },
    {
      title: '填充模式',
      desc: 'fit 对应 CSS object-fit，cover 裁切填满，contain 完整显示。',
      code: `<Image src={url} width={160} height={110} fit="cover" />
<Image src={url} width={160} height={110} fit="contain" />`,
      render: (
        <div style={{ display: 'flex', gap: 12 }}>
          <Image src={workspaceImage} alt="工作台 cover" width={160} height={110} fit="cover" />
          <Image src={workspaceImage} alt="工作台 contain" width={160} height={110} fit="contain" />
        </div>
      )
    },
    {
      title: '图片列表预览',
      desc: '以图片列表展示多张图片；点击任一图片进入预览并定位到对应图片，可左右切换，到边界停止。',
      code: `const gallery = [url1, url2, url3];

{gallery.map((src, index) => (
  <Image
    key={src}
    src={src}
    previewSrcList={gallery}
    preview
  />
))}`,
      render: <ImageListDemo />
    },
    {
      title: '方法调用',
      desc: '直接调用 Image.show 显示单图或图片数组，Image.close 关闭预览，无需预先渲染组件实例。',
      code: `import Image from '@zdy-design/pc/Image';

Image.show(url);
Image.show(gallery, 1);
Image.close();`,
      render: <ImageMethodDemo />
    },
    {
      title: '加载失败',
      desc: '未提供 src 或加载失败时只展示 fallback 内容，不再叠加加载中提示。',
      code: `<Image width={160} height={110} fallback="图片加载失败" />`,
      render: (
        <Image width={160} height={110} fallback="图片加载失败" />
      )
    }
  ],
  api: [
    { prop: 'src', desc: '图片地址', type: 'string', default: '-' },
    { prop: 'alt', desc: '图片描述', type: 'string', default: "''" },
    { prop: 'width', desc: '容器宽度，数字按 px 处理', type: 'number | string', default: '-' },
    { prop: 'height', desc: '容器高度，数字按 px 处理', type: 'number | string', default: '-' },
    { prop: 'fit', desc: '图片填充模式', type: "'fill' | 'contain' | 'cover' | 'none' | 'scale-down'", default: "'cover'" },
    { prop: 'lazy', desc: '是否懒加载', type: 'boolean', default: 'false' },
    { prop: 'preview', desc: '是否点击预览大图', type: 'boolean', default: 'false' },
    { prop: 'previewSrcList', desc: '预览大图组，传入后预览层支持左右切换', type: 'string[]', default: '-' },
    { prop: 'placeholder', desc: '加载中占位内容', type: 'ReactNode', default: "'加载中'" },
    { prop: 'fallback', desc: '加载失败内容', type: 'ReactNode', default: "'加载失败'" },
    { prop: 'Image.show(source, index?)', desc: '静态方法：显示单图或图片数组，无需组件实例', type: 'string | string[]', default: '-' },
    { prop: 'Image.close()', desc: '静态方法：关闭当前预览', type: '() => void', default: '-' },
    { prop: 'onLoad', desc: '图片加载完成回调', type: 'function', default: '-' },
    { prop: 'onError', desc: '图片加载失败回调', type: 'function', default: '-' },
    { prop: 'onClick', desc: '点击回调', type: 'function', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default imageDemo;
