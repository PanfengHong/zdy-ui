/* eslint-disable react-refresh/only-export-components */
import { useRef, useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MSignature from './MSignature';
import type { SignatureHandle } from './types';
import MButton from '../MButton/MButton';

// 演示用的默认签名图
const sampleSignature = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><path d="M40 120 C70 50 100 50 120 110 S170 150 195 85 S235 70 260 110 S300 120 320 80" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/></svg>'
)}`;

const BasicDemo = () => {
  const [value, setValue] = useState<string | null>(null);

  return (
    <div className="mdemo-stack">
      <MSignature value={value} onChange={setValue} />
      <div>{value ? '已签名' : '未签名'}</div>
    </div>
  );
};

const HandleDemo = () => {
  const signatureRef = useRef<SignatureHandle>(null);
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div className="mdemo-stack">
      <MSignature
        ref={signatureRef}
        showClear={false}
        height={160}
        onChange={setPreview}
      />
      <div style={{ display: 'flex', gap: 8 }}>
        <MButton size="small" onClick={() => signatureRef.current?.clear()}>
          清空
        </MButton>
        <MButton
          size="small"
          onClick={() => setPreview(signatureRef.current?.toDataURL() ?? null)}
        >
          导出预览
        </MButton>
      </div>
      {preview && (
        <img
          src={preview}
          alt="签名预览"
          style={{ width: 120, border: '1px solid #eef1f5', borderRadius: 8 }}
        />
      )}
    </div>
  );
};

const mSignatureDemo: DemoConfig = {
  intro:
    '移动端签名组件针对触屏书写优化，支持手指与触控笔，画笔更粗、触控热区更大，并提供清空重签与只读/禁用状态。',
  demos: [
    {
      title: '基础用法',
      desc: '在画布上直接书写，结束后通过 onChange 获取签名图。',
      code: `
const [value, setValue] = useState<string | null>(null);

<MSignature value={value} onChange={setValue} />
      `.trim(),
      render: <BasicDemo />,
    },
    {
      title: '自定义画笔',
      desc: '通过 penColor、penWidth 与 backgroundColor 调整书写效果。',
      code: `<MSignature penColor="#1890ff" penWidth={5} backgroundColor="#f7f9fc" />`,
      render: <MSignature penColor="#1890ff" penWidth={5} backgroundColor="#f7f9fc" />,
    },
    {
      title: '只读与禁用',
      desc: '只读与禁用状态下不可书写，可通过 defaultValue 展示已有签名。',
      code: `<MSignature readOnly defaultValue={sampleSignature} showClear={false} />
<MSignature disabled defaultValue={sampleSignature} />`,
      render: (
        <div className="mdemo-stack">
          <MSignature readOnly defaultValue={sampleSignature} showClear={false} height={160} />
          <MSignature disabled defaultValue={sampleSignature} height={160} />
        </div>
      ),
    },
    {
      title: '通过 ref 操作',
      desc: '通过 ref 调用 clear、isEmpty、toDataURL 等方法。',
      code: `
const signatureRef = useRef<SignatureHandle>(null);

<MSignature ref={signatureRef} showClear={false} onChange={setPreview} />
<MButton onClick={() => signatureRef.current?.clear()}>清空</MButton>
<MButton onClick={() => setPreview(signatureRef.current?.toDataURL() ?? null)}>导出预览</MButton>
      `.trim(),
      render: <HandleDemo />,
    },
  ],
  api: [
    { prop: 'value', desc: '受控签名图（data URL）', type: 'string | null', default: '-' },
    { prop: 'defaultValue', desc: '初始签名图（data URL）', type: 'string | null', default: '-' },
    { prop: 'width', desc: '画布宽度', type: 'number', default: '320' },
    { prop: 'height', desc: '画布高度', type: 'number', default: '180' },
    { prop: 'penColor', desc: '画笔颜色', type: 'string', default: "'#000000'" },
    { prop: 'penWidth', desc: '画笔粗细', type: 'number', default: '3' },
    { prop: 'backgroundColor', desc: '画布背景色', type: 'string', default: "'#ffffff'" },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'readOnly', desc: '是否只读', type: 'boolean', default: 'false' },
    { prop: 'showClear', desc: '是否显示清空按钮', type: 'boolean', default: 'true' },
    { prop: 'clearText', desc: '清空按钮文案', type: 'string', default: "'清空重签'" },
    { prop: 'placeholder', desc: '空画布提示文案', type: 'string', default: "'请在此处签名'" },
    { prop: 'onChange', desc: '签名变化回调，清空时返回 null', type: '(value: string | null) => void', default: '-' },
    { prop: 'onClear', desc: '清空回调', type: '() => void', default: '-' },
    { group: 'Ref 方法', prop: 'clear', desc: '清空画布并触发 onChange(null)', type: '() => void', default: '-' },
    { group: 'Ref 方法', prop: 'isEmpty', desc: '当前画布是否为空', type: '() => boolean', default: '-' },
    { group: 'Ref 方法', prop: 'toDataURL', desc: '导出为 data URL', type: '(type?, quality?) => string', default: '-' },
  ],
};

export default mSignatureDemo;
