/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';
import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Dialog from './Dialog';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';

const BasicDialogDemo = () => {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Button onClick={() => setVisible(true)}>
          打开对话框
        </Button>
      </div>
      <Dialog
        title="对话框标题"
        visible={visible}
        onClose={() => setVisible(false)}
      >
        对话框内容
      </Dialog>
    </>
  );
};

const IconDialogDemo = () => {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Button onClick={() => setVisible(true)}>
          打开对话框
        </Button>
      </div>
      <Dialog
        visible={visible}
        title="对话框标题"
        icon={<Icon type="home" />}
        onClose={() => setVisible(false)}
      >
        对话框内容
      </Dialog>
    </>
  );
};

const DescriptionDialogDemo = () => {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Button onClick={() => setVisible(true)}>
          打开对话框
        </Button>
      </div>
      <Dialog
        title="编辑 Agent"
        description="变更将在下次运行时生效。"
        extra={<Button>查看帮助</Button>}
        visible={visible}
        onClose={() => setVisible(false)}
        footer={
          <>
            <Button onClick={() => setVisible(false)}>取消</Button>
            <Button type="primary" onClick={() => setVisible(false)}>保存</Button>
          </>
        }
      >
        对话框内容
      </Dialog>
    </>
  );
};

const dialogDemo: DemoConfig = {
  demos: [
    {
      title: '基础用法',
      code: `const [visible, setVisible] = useState(false);\n\n<Button onClick={() => setVisible(true)}>\n  打开对话框\n</Button>\n\n<Dialog\n  title="对话框标题"\n  visible={visible}\n  onClose={() => setVisible(false)}\n>\n  对话框内容\n</Dialog>`,
      render: <BasicDialogDemo />,
    },
    {
      title: '描述与自定义操作',
      desc: 'description 展示在标题下方，extra 渲染在关闭按钮左侧；两者都不会影响标题行的垂直居中。',
      code: `<Dialog
  title="编辑 Agent"
  description="变更将在下次运行时生效。"
  extra={<Button size="small">查看帮助</Button>}
  visible={visible}
  onClose={() => setVisible(false)}
>
  对话框内容
</Dialog>`,
      render: <DescriptionDialogDemo />,
    },
    {
      title: '带图标对话框',
      code: `<Dialog\n  visible={visible}\n title="对话框标题"\n icon={<Icon name="home" />}\n  onClose={() => setVisible(false)}\n>\n  对话框内容\n</Dialog>`,
      render: <IconDialogDemo />,
    },
  ],
  api: [
    { prop: 'visible', desc: '是否显示对话框', type: 'boolean', default: 'false' },
    { prop: 'title', desc: '对话框标题', type: 'ReactNode', default: '-' },
    { prop: 'description', desc: '标题下方的描述', type: 'ReactNode', default: '-' },
    { prop: 'extra', desc: '关闭按钮左侧的自定义操作', type: 'ReactNode', default: '-' },
    { prop: 'width', desc: '对话框宽度', type: 'string | number', default: '520' },
    { prop: 'closable', desc: '是否显示关闭按钮', type: 'boolean', default: 'true' },
    { prop: 'mask', desc: '是否显示遮罩', type: 'boolean', default: 'true' },
    { prop: 'maskClosable', desc: '点击遮罩是否关闭', type: 'boolean', default: 'true' },
    { prop: 'onClose', desc: '关闭回调', type: 'function', default: '-' },
    { prop: 'footer', desc: '自定义底部；传 null 隐藏底部', type: 'ReactNode | null', default: '默认取消/确定' },
    { prop: 'onOk', desc: '点击确定回调，未传时调用 onClose', type: 'function', default: '-' },
    { prop: 'onCancel', desc: '点击取消回调，未传时调用 onClose', type: 'function', default: '-' },
    { prop: 'okText', desc: '确定按钮文案', type: 'ReactNode', default: "'确定'" },
    { prop: 'cancelText', desc: '取消按钮文案', type: 'ReactNode', default: "'取消'" },
    { prop: 'confirmLoading', desc: '确定按钮加载态', type: 'boolean', default: 'false' },
    { prop: 'okButtonProps', desc: '确定按钮属性', type: 'Partial<BaseButtonProps>', default: '-' },
    { prop: 'cancelButtonProps', desc: '取消按钮属性', type: 'Partial<BaseButtonProps>', default: '-' },
  ],
};

export default dialogDemo;
