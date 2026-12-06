/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import QRCode from './QRCode';
import type { QRCodeStatus } from './types';
import Button from '../Button/Button';

// 演示用的内联 logo，实际业务可直接传入图片地址
const logo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="14" fill="#1890ff"/><text x="32" y="43" font-family="Arial, sans-serif" font-size="36" font-weight="700" fill="#fff" text-anchor="middle">Z</text></svg>'
)}`;

const StatusDemo = () => {
  const [status, setStatus] = useState<QRCodeStatus>('expired');

  const handleRefresh = () => {
    setStatus('loading');
    window.setTimeout(() => setStatus('active'), 800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
      <QRCode value="https://zdy.design" status={status} onRefresh={handleRefresh} />
      {status === 'active' && (
        <Button size="small" onClick={() => setStatus('expired')}>
          模拟过期
        </Button>
      )}
    </div>
  );
};

const qrCodeDemo: DemoConfig = {
  intro:
    '二维码组件基于 UTF-8 编码生成，支持 URL、文本与中文内容，可调整尺寸、颜色、纠错级别、中心图标，并提供加载与过期状态。',
  demos: [
    {
      title: '基础用法',
      code: `<QRCode value="https://zdy.design" />`,
      render: <QRCode value="https://zdy.design" />,
    },
    {
      title: '尺寸与边框',
      code: `<QRCode value="https://zdy.design" size={96} />
<QRCode value="https://zdy.design" size={128} />
<QRCode value="https://zdy.design" size={160} bordered={false} />`,
      render: (
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <QRCode value="https://zdy.design" size={96} />
          <QRCode value="https://zdy.design" size={128} />
          <QRCode value="https://zdy.design" size={160} bordered={false} />
        </div>
      ),
    },
    {
      title: '自定义颜色',
      code: `<QRCode
  value="https://zdy.design"
  color="#0f5bc4"
  bgColor="#e6f7ff"
  level="Q"
/>`,
      render: (
        <QRCode value="https://zdy.design" color="#0f5bc4" bgColor="#e6f7ff" level="Q" />
      ),
    },
    {
      title: '中心图标',
      code: `<QRCode value="https://zdy.design" icon={logo} iconSize={32} />`,
      render: <QRCode value="https://zdy.design" icon={logo} iconSize={32} />,
    },
    {
      title: '加载与过期状态',
      desc: 'status 控制遮罩状态，过期时可通过 onRefresh 触发刷新。',
      code: `<QRCode
  value="https://zdy.design"
  status={status}
  onRefresh={handleRefresh}
/>`,
      render: <StatusDemo />,
    },
    {
      title: '中文内容',
      code: `<QRCode value="中文字符二维码测试" />`,
      render: <QRCode value="中文字符二维码测试" />,
    },
  ],
  api: [
    { prop: 'value', desc: '二维码内容，支持文本、链接与中文', type: 'string', default: '-' },
    { prop: 'size', desc: '二维码尺寸（宽高相同）', type: 'number', default: '160' },
    { prop: 'level', desc: '纠错级别', type: "'L' | 'M' | 'Q' | 'H'", default: "'M'" },
    { prop: 'color', desc: '深色模块颜色', type: 'string', default: "'#000000'" },
    { prop: 'bgColor', desc: '背景颜色', type: 'string', default: "'#ffffff'" },
    { prop: 'marginSize', desc: '静区宽度（单位：模块）', type: 'number', default: '2' },
    { prop: 'bordered', desc: '是否显示边框', type: 'boolean', default: 'true' },
    { prop: 'icon', desc: '中心图标地址', type: 'string', default: '-' },
    { prop: 'iconSize', desc: '中心图标尺寸', type: 'number', default: 'size 的 20%' },
    { prop: 'status', desc: '展示状态', type: "'active' | 'loading' | 'expired'", default: "'active'" },
    { prop: 'onRefresh', desc: '过期状态下点击刷新的回调', type: '() => void', default: '-' },
  ],
};

export default qrCodeDemo;
