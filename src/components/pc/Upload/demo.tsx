import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Upload from './Upload';

const sampleImage = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270"><rect width="480" height="270" fill="#e6f7ff"/><circle cx="240" cy="120" r="56" fill="#1890ff"/><text x="240" y="216" text-anchor="middle" font-size="20" fill="#096dd9">Preview</text></svg>'
)}`;

const sampleHtml = `data:text/html;charset=utf-8,${encodeURIComponent(
  '<html><body style="font-family:sans-serif;padding:32px"><h2>HTML 预览</h2><p>HTML 文件在沙箱 iframe 中渲染，脚本不会执行。</p><button>示例按钮</button></body></html>'
)}`;

const sampleText = `data:text/plain;charset=utf-8,${encodeURIComponent(
  '这是一个纯文本预览示例。\n\n文本文件会以等宽字体展示，并保留换行。'
)}`;

const previewFileList = [
  {
    uid: 'preview-1',
    name: '示例图片.svg',
    status: 'done' as const,
    percent: 100,
    size: 2048,
    type: 'image/svg+xml',
    url: sampleImage,
  },
  {
    uid: 'preview-2',
    name: '示例页面.html',
    status: 'done' as const,
    percent: 100,
    size: 1024,
    type: 'text/html',
    url: sampleHtml,
  },
  {
    uid: 'preview-3',
    name: '说明.txt',
    status: 'done' as const,
    percent: 100,
    size: 512,
    type: 'text/plain',
    url: sampleText,
  },
];

const uploadDemo: DemoConfig = {
  demos: [
    {
      title: '基础示例',
      code: `<Upload action="/api/upload" />`,
      render: <Upload action="/api/upload" />,
    },
    {
      title: '拖拽与粘贴上传',
      code: `<Upload action="/api/upload" multiple enablePaste />`,
      render: <Upload action="/api/upload" multiple enablePaste />,
    },
    {
      title: '图片裁剪',
      code: `<Upload action="/api/upload" accept="image/*" crop={{ aspectRatio: 1 }} />`,
      render: <Upload action="/api/upload" accept="image/*" crop={{ aspectRatio: 1 }} />,
    },
    {
      title: '文件预览',
      code: `const fileList = [\n  { uid: '1', name: 'logo.png', type: 'image/png', status: 'done', url: imageUrl },\n  { uid: '2', name: 'page.html', type: 'text/html', status: 'done', url: htmlUrl },\n  { uid: '3', name: 'readme.txt', type: 'text/plain', status: 'done', url: textUrl }\n];\n\n<Upload action="/api/upload" defaultFileList={fileList} />`,
      render: <Upload action="/api/upload" defaultFileList={previewFileList} />,
    },
    {
      title: '分片上传与断点续传',
      code: `<Upload\n  action="/api/upload/chunk"\n  chunked={{\n    chunkSize: 1024 * 1024,\n    mergeAction: '/api/upload/merge',\n    checkAction: '/api/upload/check',\n    retries: 2\n  }}\n/>`,
      render: (
        <Upload
          action="/api/upload/chunk"
          chunked={{
            chunkSize: 1024 * 1024,
            mergeAction: '/api/upload/merge',
            checkAction: '/api/upload/check',
            retries: 2,
          }}
        />
      ),
    },
    {
      title: '限制文件类型',
      code: `<Upload action="/api/upload" accept=".jpg,.png,.gif" />`,
      render: <Upload action="/api/upload" accept=".jpg,.png,.gif" />,
    },
    {
      title: '限制文件大小（2MB）',
      code: `<Upload action="/api/upload" maxFileSize={2 * 1024 * 1024} />`,
      render: <Upload action="/api/upload" maxFileSize={2 * 1024 * 1024} />,
    },
    {
      title: '限制上传数量',
      code: `<Upload action="/api/upload" maxCount={3} />`,
      render: <Upload action="/api/upload" maxCount={3} />,
    },
    {
      title: '禁用状态',
      code: `<Upload action="/api/upload" disabled />`,
      render: <Upload action="/api/upload" disabled />,
    },
    {
      title: '自定义回调',
      code: `<Upload \n  action="/api/upload"\n  onProgress={(percent, file) => console.log('进度:', percent, file)}\n  onSuccess={(response, file) => console.log('成功:', response, file)}\n  onError={(error, file) => console.log('失败:', error, file)}\n  onChange={(fileList) => console.log('文件列表:', fileList)}\n  onRemove={(file) => console.log('移除:', file)}\n/>`,
      render: (
        <Upload
          action="/api/upload"
          onProgress={(percent, file) => console.log('进度:', percent, file)}
          onSuccess={(response, file) => console.log('成功:', response, file)}
          onError={(error, file) => console.log('失败:', error, file)}
          onChange={(fileList) => console.log('文件列表:', fileList)}
          onRemove={(file) => console.log('移除:', file)}
        />
      ),
    },
    {
      title: '上传前校验',
      code: `<Upload \n  action="/api/upload"\n  beforeUpload={(file) => {\n    if (file.size > 5 * 1024 * 1024) {\n      alert('文件大小不能超过 5MB');\n      return false;\n    }\n    return true;\n  }}\n/>`,
      render: (
        <Upload
          action="/api/upload"
          beforeUpload={(file) => {
            if (file.size > 5 * 1024 * 1024) {
              alert('文件大小不能超过 5MB');
              return false;
            }
            return true;
          }}
        />
      ),
    },
    {
      title: '不显示上传列表',
      code: `<Upload action="/api/upload" showUploadList={false} />`,
      render: <Upload action="/api/upload" showUploadList={false} />,
    },
  ],
  api: [
    { prop: 'action', desc: '上传接口地址', type: 'string', default: '-' },
    { prop: 'method', desc: '请求方法', type: "'post' | 'get'", default: 'post' },
    { prop: 'headers', desc: '请求头', type: 'object', default: '-' },
    { prop: 'data', desc: '附加数据', type: 'object', default: '-' },
    { prop: 'accept', desc: '接受的文件类型', type: 'string', default: '-' },
    { prop: 'multiple', desc: '是否支持多选', type: 'boolean', default: 'false' },
    { prop: 'maxFileSize', desc: '最大文件大小（字节）', type: 'number', default: '-' },
    { prop: 'maxCount', desc: '最大上传数量', type: 'number', default: '-' },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'showUploadList', desc: '是否显示上传列表', type: 'boolean', default: 'true' },
    { prop: 'enablePaste', desc: '聚焦上传区域后是否允许粘贴文件', type: 'boolean', default: 'false' },
    { prop: 'crop', desc: '图片裁剪配置，aspectRatio 为裁剪比例', type: 'boolean | { aspectRatio, quality }', default: 'false' },
    { prop: 'preview', desc: '是否显示预览入口，图片与 PDF 弹窗预览，其他新窗口打开', type: 'boolean', default: 'true' },
    { prop: 'chunked', desc: '分片上传配置，配置 mergeAction 后启用断点续传', type: '{ chunkSize, mergeAction, checkAction, retries }', default: '-' },
    { prop: 'defaultFileList', desc: '初始文件列表', type: 'UploadFile[]', default: '[]' },
    { prop: 'beforeUpload', desc: '上传前校验', type: 'function(file)', default: '-' },
    { prop: 'onProgress', desc: '上传进度回调', type: 'function(percent, file)', default: '-' },
    { prop: 'onSuccess', desc: '上传成功回调', type: 'function(response, file)', default: '-' },
    { prop: 'onError', desc: '上传失败回调', type: 'function(error, file)', default: '-' },
    { prop: 'onChange', desc: '文件列表变化回调', type: 'function(fileList)', default: '-' },
    { prop: 'onRemove', desc: '移除文件回调', type: 'function(file)', default: '-' },
    { prop: 'onPreview', desc: '自定义预览，配置后不再打开内置预览弹窗', type: 'function(file)', default: '-' },
  ],
};

export default uploadDemo;

