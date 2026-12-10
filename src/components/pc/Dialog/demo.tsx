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

const ExtraDialogDemo = () => {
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

const DraggableDialogDemo = () => {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Button onClick={() => setVisible(true)}>打开可拖拽对话框</Button>
      </div>
      <Dialog
        title="可拖拽 / 最大化"
        maximizable
        visible={visible}
        onClose={() => setVisible(false)}
        onCancel={() => setVisible(false)}
        onOk={() => setVisible(false)}
      >
        <div style={{ height: '240px' }}>
          按住标题栏拖动我，点击右上角按钮切换最大化。
        </div>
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
      title: '自定义操作',
      desc: 'extra 渲染在关闭按钮左侧，与标题行垂直居中。',
      code: `<Dialog
  title="编辑 Agent"
  extra={<Button>查看帮助</Button>}
  visible={visible}
  onClose={() => setVisible(false)}
>
  对话框内容
</Dialog>`,
      render: <ExtraDialogDemo />,
    },
    {
      title: '拖拽与最大化',
      desc: 'draggable 默认开启，标题栏显示 move 光标并可拖动；maximizable 在关闭按钮左侧展示最大化按钮，最大化后四周保留 wrap 的留白。',
      code: `<Dialog
  title="可拖拽 / 最大化"
  maximizable
  visible={visible}
  onClose={() => setVisible(false)}
>
  内容
</Dialog>`,
      render: <DraggableDialogDemo />,
    },
    {
      title: '带图标对话框',
      desc: 'icon 会渲染在标题左侧，与标题保持垂直居中。',
      code: `<Dialog
  title="对话框标题"
  icon={<Icon type="home" />}
  visible={visible}
  onClose={() => setVisible(false)}
>
  对话框内容
</Dialog>`,
      render: <IconDialogDemo />,
    },
  ],
  api: [
    { prop: 'visible', desc: '是否显示对话框', type: 'boolean', default: 'false' },
    { prop: 'title', desc: '对话框标题', type: 'ReactNode', default: '-' },
    { prop: 'extra', desc: '关闭按钮左侧的自定义操作', type: 'ReactNode', default: '-' },
    { prop: 'width', desc: '对话框宽度', type: 'string | number', default: '520' },
    { prop: 'closable', desc: '是否显示关闭按钮', type: 'boolean', default: 'true' },
    { prop: 'mask', desc: '是否显示遮罩', type: 'boolean', default: 'true' },
    { prop: 'maskClosable', desc: '点击遮罩是否关闭', type: 'boolean', default: 'true' },
    { prop: 'draggable', desc: '是否可拖拽移动（最大化时禁用）', type: 'boolean', default: 'true' },
    { prop: 'maximizable', desc: '是否显示最大化按钮', type: 'boolean', default: 'false' },
    { prop: 'onMaximizeChange', desc: '最大化状态变化回调', type: 'function', default: '-' },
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
