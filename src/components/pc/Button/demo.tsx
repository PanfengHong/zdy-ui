import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Button from './Button';
import Icon from '../Icon/Icon';

const buttonDemo: DemoConfig = {
  demos: [
    {
      title: '基础示例',
      code: `<Button type="primary">Primary</Button>\n<Button type="default">Default</Button>\n<Button type="text">Text</Button>\n<Button type="link">Link</Button>\n<Button disabled>Disabled</Button>`,
      render: (
        <div className="button-group">
          <Button type="primary">Primary</Button>
          <Button type="default">Default</Button>
          <Button type="text">Text</Button>
          <Button type="link">Link</Button>
          <Button disabled>Disabled</Button>
        </div>
      ),
    },
    {
      title: '按钮尺寸',
      code: `<Button type="primary" size="small">Small</Button>\n<Button type="primary" size="medium">Medium</Button>\n<Button type="primary" size="large">Large</Button>\n<Button type="default" size="small">Small</Button>\n<Button type="default" size="medium">Medium</Button>\n<Button type="default" size="large">Large</Button>`,
      render: (
        <>
          <div className="button-group">
            <Button type="primary" size="small">Small</Button>
            <Button type="primary" size="medium">Medium</Button>
            <Button type="primary" size="large">Large</Button>
          </div>
          <div className="button-group">
            <Button type="default" size="small">Small</Button>
            <Button type="default" size="medium">Medium</Button>
            <Button type="default" size="large">Large</Button>
          </div>
        </>
      ),
    },
    {
      title: '按钮类型',
      code: `<Button type="default">Default</Button>\n<Button type="primary">Primary</Button>\n<Button type="success">Success</Button>\n<Button type="warning">Warning</Button>\n<Button type="danger">Danger</Button>`,
      render: (
        <div className="button-group">
          <Button type="default">Default</Button>
          <Button type="primary">Primary</Button>
          <Button type="success">Success</Button>
          <Button type="warning">Warning</Button>
          <Button type="danger">Danger</Button>
        </div>
      ),
    },
    {
      title: '按钮形状',
      code: `<Button type="primary" shape="round">Button</Button>\n<Button type="primary" shape="circle" aria-label="搜索">\n  <Icon type="search" />\n</Button>`,
      render: (
        <div className="button-group">
          <div className="button-shape-item">
            <Button type="primary" shape="round">Button</Button>
            <span className="button-shape-label">round</span>
          </div>
          <div className="button-shape-item">
            <Button type="primary" shape="circle" aria-label="搜索">
              <Icon type="search" />
            </Button>
            <span className="button-shape-label">circle</span>
          </div>
        </div>
      ),
    },
    {
      title: '按钮加载中',
      code: `<Button type="primary" loading>Loading</Button>`,
      render: (
        <div className="button-group">
          <Button type="primary" loading>Loading</Button>
        </div>
      ),
    },
    {
      title: '前后缀图标',
      code: `<Button type="primary" prefix={<Icon type="add" size={14} />}>新增</Button>\n<Button type="default" prefix={<Icon type="search" size={14} />}>搜索</Button>\n<Button type="default" suffix={<Icon type="chevron-down" size={14} />}>下拉</Button>\n<Button type="primary" prefix={<Icon type="arrow-left" size={14} />} suffix={<Icon type="arrow-right" size={14} />}>导航</Button>`,
      render: (
        <div className="button-group">
          <Button type="primary" prefix={<Icon type="add" size={14} color="#fff" />}>新增</Button>
          <Button type="default" prefix={<Icon type="search" size={14} />}>搜索</Button>
          <Button type="default" suffix={<Icon type="chevron-down" size={14} />}>下拉</Button>
          <Button type="primary" prefix={<Icon type="chevron-left" size={14} color="#fff" />} suffix={<Icon type="chevron-right" size={14} color="#fff" />}>导航</Button>
        </div>
      ),
    },
  ],
  api: [
    { prop: 'type', desc: '按钮类型', type: 'ButtonType', default: 'default' },
    { prop: 'size', desc: '按钮尺寸', type: 'SizeType', default: 'medium' },
    { prop: 'shape', desc: '按钮形状', type: 'ButtonShape', default: 'default' },
    { prop: 'disabled', desc: '是否禁用', type: 'boolean', default: 'false' },
    { prop: 'loading', desc: '是否加载中', type: 'boolean', default: 'false' },
    { prop: 'prefix', desc: '前缀图标', type: 'ReactNode', default: '-' },
    { prop: 'suffix', desc: '后缀图标', type: 'ReactNode', default: '-' },
    { prop: 'onClick', desc: '点击事件回调', type: 'function', default: '-' },
    { prop: 'children', desc: '按钮内容', type: 'ReactNode', default: '-' }
  ],
};

export default buttonDemo;
