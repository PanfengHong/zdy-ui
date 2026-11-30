/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import type { DemoConfig } from '../../../pages/Components/Demo/types';
import MButton from '../MButton/MButton';
import MInput from '../MInput/MInput';
import MSelect from '../MSelect/MSelect';
import MForm, { MFormItem } from './MForm';

const BasicDemo = () => {
  const [submitted, setSubmitted] = useState<Record<string, unknown> | null>(null);

  return (
    <div className="mdemo-stack">
      <MForm initialValues={{ username: '', city: '' }} onFinish={setSubmitted}>
        <MFormItem name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
          <MInput placeholder="请输入用户名" />
        </MFormItem>
        <MFormItem name="city" label="城市">
          <MSelect
            inline
            placeholder="请选择城市"
            options={[
              { label: '北京', value: 'beijing' },
              { label: '上海', value: 'shanghai' },
              { label: '深圳', value: 'shenzhen' }
            ]}
          />
        </MFormItem>
        <MButton type="primary">提交</MButton>
      </MForm>
      <p className="mdemo-tip">
        {submitted ? `提交结果：${JSON.stringify(submitted)}` : '填写后点击提交，MButton 默认触发表单提交。'}
      </p>
    </div>
  );
};

const ValidateDemo = () => {
  const [failed, setFailed] = useState<Record<string, string> | null>(null);

  return (
    <div className="mdemo-stack">
      <MForm
        initialValues={{ phone: '' }}
        onFinish={() => setFailed(null)}
        onFinishFailed={setFailed}
      >
        <MFormItem
          name="phone"
          label="手机号"
          required
          help="请输入 11 位手机号"
          rules={[
            { required: true, message: '手机号不能为空' },
            { pattern: /^1\d{10}$/, message: '手机号格式不正确' }
          ]}
        >
          <MInput placeholder="请输入手机号" />
        </MFormItem>
        <MButton type="primary">校验并提交</MButton>
      </MForm>
      <p className="mdemo-tip">
        {failed ? Object.values(failed)[0] : '必填与正则校验会在提交时展示错误文案。'}
      </p>
    </div>
  );
};

const DisabledDemo = () => (
  <div className="mdemo-stack">
    <MForm layout="horizontal" labelWidth={72} disabled initialValues={{ note: '只读内容' }}>
      <MFormItem label="备注" extra="整张表单禁用">
        <MInput />
      </MFormItem>
    </MForm>
  </div>
);

const mFormDemo: DemoConfig = {
  intro:
    '移动端表单提供字段值注入、校验与提交能力，默认纵向布局，控件高度适配触屏；MSelect 的 (value, option) 事件也能正确提取字段值。',
  demos: [
    {
      title: '基础用法',
      desc: 'MFormItem 按 name 注入 value/onChange，MButton 位于表单内时默认提交。',
      code: `const [submitted, setSubmitted] = useState<Record<string, unknown> | null>(null);

<MForm initialValues={{ username: '', city: '' }} onFinish={setSubmitted}>
  <MFormItem name="username" label="用户名" rules={[{ required: true }]}>
    <MInput placeholder="请输入用户名" />
  </MFormItem>
  <MFormItem name="city" label="城市">
    <MSelect inline options={[{ label: '北京', value: 'beijing' }]} />
  </MFormItem>
  <MButton type="primary">提交</MButton>
</MForm>`,
      render: <BasicDemo />
    },
    {
      title: '字段校验',
      desc: 'required、pattern 等规则在提交时校验，错误文案显示在控件下方。',
      code: `<MForm initialValues={{ phone: '' }} onFinishFailed={setFailed}>
  <MFormItem
    name="phone"
    label="手机号"
    rules={[
      { required: true, message: '手机号不能为空' },
      { pattern: /^1\\d{10}$/, message: '手机号格式不正确' }
    ]}
  >
    <MInput placeholder="请输入手机号" />
  </MFormItem>
  <MButton type="primary">校验并提交</MButton>
</MForm>`,
      render: <ValidateDemo />
    },
    {
      title: '横向与禁用',
      desc: 'layout="horizontal" 配合 labelWidth 对齐标签，disabled 禁用整张表单。',
      code: `<MForm layout="horizontal" labelWidth={72} disabled initialValues={{ note: '只读内容' }}>
  <MFormItem label="备注" extra="整张表单禁用">
    <MInput />
  </MFormItem>
</MForm>`,
      render: <DisabledDemo />
    }
  ],
  api: [
    { prop: 'initialValues', desc: '表单初始值', type: 'Record<string, unknown>', default: '{}' },
    { prop: 'values', desc: '表单值（受控）', type: 'Record<string, unknown>', default: '-' },
    { prop: 'onValuesChange', desc: '字段值变化回调', type: 'function(changed, all)', default: '-' },
    { prop: 'onFinish', desc: '校验通过后的提交回调', type: 'function(values)', default: '-' },
    { prop: 'onFinishFailed', desc: '校验失败回调', type: 'function(errors)', default: '-' },
    { prop: 'labelWidth', desc: '标签宽度', type: 'number | string', default: '-' },
    { prop: 'labelAlign', desc: '标签对齐', type: "'left' | 'right'", default: "'left'" },
    { prop: 'layout', desc: '表单布局', type: "'horizontal' | 'vertical' | 'inline'", default: "'vertical'" },
    { prop: 'size', desc: '控件尺寸', type: "'small' | 'medium' | 'large'", default: "'medium'" },
    { prop: 'disabled', desc: '是否禁用整张表单', type: 'boolean', default: 'false' },
    { prop: 'MFormItem.name', desc: '字段名', type: 'string', default: '-' },
    { prop: 'MFormItem.label', desc: '字段标签', type: 'ReactNode', default: '-' },
    { prop: 'MFormItem.rules', desc: '校验规则', type: 'MFormRule[]', default: '[]' },
    { prop: 'MFormItem.validateTrigger', desc: '校验触发时机', type: "'change' | 'blur' | 'both'", default: "'change'" },
    { prop: 'MFormItem.required', desc: '是否显示必填标记', type: 'boolean', default: '按 rules 推导' },
    { prop: 'MFormItem.help', desc: '帮助文案', type: 'ReactNode', default: '-' },
    { prop: 'MFormItem.extra', desc: '额外说明', type: 'ReactNode', default: '-' },
    { prop: 'className', desc: '自定义类名', type: 'string', default: '-' },
    { prop: 'style', desc: '自定义样式', type: 'CSSProperties', default: '-' }
  ]
};

export default mFormDemo;
