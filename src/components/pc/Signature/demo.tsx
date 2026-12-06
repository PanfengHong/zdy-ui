/* eslint-disable react-refresh/only-export-components */
import { useRef, useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Signature from './Signature';
import type { SignatureHandle } from './types';
import Button from '../Button/Button';

// 演示用的默认签名图，实际业务中通常来自历史签名数据
const sampleSignature = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="200"><path d="M60 140 C110 60 150 60 180 130 S250 170 280 100 S340 80 370 130 S430 150 470 90" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/></svg>'
)}`;

const BasicDemo = () => {
  const [value, setValue] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Signature value={value} onChange={setValue} />
      <span style={{ color: value ? '#52c41a' : '#999', fontSize: 13 }}>
        {value ? '已签名' : '未签名'}
      </span>
    </div>
  );
};

const HandleDemo = () => {
  const signatureRef = useRef<SignatureHandle>(null);
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Signature
        ref={signatureRef}
        width={480}
        height={160}
        showClear={false}
        onChange={setPreview}
      />
      <div style={{ display: 'flex', gap: 8 }}>
        <Button size="small" onClick={() => signatureRef.current?.clear()}>
          清空
        </Button>
        <Button
          size="small"
          onClick={() => setPreview(signatureRef.current?.toDataURL() ?? null)}
        >
          导出预览
        </Button>
      </div>
      {preview && (
        <img
          src={preview}
          alt="签名预览"
          style={{ width: 160, border: '1px solid #f0f0f0', borderRadius: 6 }}
        />
      )}
    </div>
  );
};

const signatureDemo: DemoConfig = {
  intro:
    '签名组件基于 Canvas 实现，支持鼠标、触控笔与手指书写，自动适配高清屏，并提供受控值、清空、导出与只读/禁用状态。',
  demos: [
    {
      title: '基础用法',
      code: `
const [value, setValue] = useState<string | null>(null);

<Signature value={value} onChange={setValue} />
      `.trim(),
      render: <BasicDemo />,
    },
    {
      title: '自定义画笔',
      code: `
<Signature
  penColor="#1890ff"
  penWidth={4}
  backgroundColor="#f7f9fc"
/>
      `.trim(),
      render: <Signature penColor="#1890ff" penWidth={4} backgroundColor="#f7f9fc" />,
    },
    {
      title: '只读与禁用',
      code: `
<Signature readOnly defaultValue={sampleSignature} showClear={false} />
<Signature disabled defaultValue={sampleSignature} />
      `.trim(),
      render: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Signature readOnly defaultValue={sampleSignature} showClear={false} width={480} height={160} />
          <Signature disabled defaultValue={sampleSignature} width={480} height={160} />
        </div>
      ),
    },
    {
      title: '通过 ref 操作',
      desc: '通过 ref 调用 clear、isEmpty、toDataURL 等方法。',
      code: `
const signatureRef = useRef<SignatureHandle>(null);

<Signature ref={signatureRef} showClear={false} onChange={setPreview} />
<Button onClick={() => signatureRef.current?.clear()}>清空</Button>
<Button onClick={() => setPreview(signatureRef.current?.toDataURL() ?? null)}>导出预览</Button>
      `.trim(),
      render: <HandleDemo />,
    },
  ],
  api: [
    { prop: 'value', desc: '受控签名图（data URL）', type: 'string | null', default: '-' },
    { prop: 'defaultValue', desc: '初始签名图（data URL）', type: 'string | null', default: '-' },
    { prop: 'width', desc: '画布宽度', type: 'number', default: '600' },
    { prop: 'height', desc: '画布高度', type: 'number', default: '200' },
    { prop: 'penColor', desc: '画笔颜色', type: 'string', default: "'#000000'" },
    { prop: 'penWidth', desc: '画笔粗细', type: 'number', default: '2' },
    { prop: 'backgroundColor', desc: '画布背景色', type: 'string', default: "'#ffffff'" },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'readOnly', desc: '是否只读', type: 'boolean', default: 'false' },
    { prop: 'showClear', desc: '是否显示清空按钮', type: 'boolean', default: 'true' },
    { prop: 'clearText', desc: '清空按钮文案', type: 'string', default: "'清空'" },
    { prop: 'placeholder', desc: '空画布提示文案', type: 'string', default: "'请在此处签名'" },
    { prop: 'onChange', desc: '签名变化回调，清空时返回 null', type: '(value: string | null) => void', default: '-' },
    { prop: 'onClear', desc: '清空回调', type: '() => void', default: '-' },
    { group: 'Ref 方法', prop: 'clear', desc: '清空画布并触发 onChange(null)', type: '() => void', default: '-' },
    { group: 'Ref 方法', prop: 'isEmpty', desc: '当前画布是否为空', type: '() => boolean', default: '-' },
    { group: 'Ref 方法', prop: 'toDataURL', desc: '导出为 data URL', type: '(type?, quality?) => string', default: '-' },
  ],
};

export default signatureDemo;
