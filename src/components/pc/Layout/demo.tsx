import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Layout from './Layout';

const layoutDemo: DemoConfig = {
  demos: [
    {
      title: '基础布局',
      code: `<Layout style={{ minHeight: '200px' }}>\n  <Layout.Header style={{ background: '#e8eef5' }}>Header</Layout.Header>\n  <Layout.Content style={{ background: '#f5f8fb' }}>Content</Layout.Content>\n  <Layout.Footer style={{ background: '#ffffff' }}>Footer</Layout.Footer>\n</Layout>`,
      render: (
        <Layout style={{ minHeight: '200px' }}>
          <Layout.Header style={{ background: '#e8eef5' }}>Header</Layout.Header>
          <Layout.Content style={{ background: '#f5f8fb' }}>Content</Layout.Content>
          <Layout.Footer style={{ background: '#ffffff' }}>Footer</Layout.Footer>
        </Layout>
      ),
    },
    {
      title: '侧边栏布局',
      code: `<Layout style={{ minHeight: '240px' }}>\n  <Layout.Sider\n    width={160}\n    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}\n  >\n    Sider\n  </Layout.Sider>\n  <Layout>\n    <Layout.Header style={{ background: '#e8eef5' }}>Header</Layout.Header>\n    <Layout.Content style={{ background: '#f5f8fb' }}>Content</Layout.Content>\n    <Layout.Footer style={{ background: '#ffffff' }}>Footer</Layout.Footer>\n  </Layout>\n</Layout>`,
      render: (
        <Layout style={{ minHeight: '240px' }}>
          <Layout.Sider
            width={160}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            Sider
          </Layout.Sider>
          <Layout>
            <Layout.Header style={{ background: '#e8eef5' }}>Header</Layout.Header>
            <Layout.Content style={{ background: '#f5f8fb' }}>Content</Layout.Content>
            <Layout.Footer style={{ background: '#ffffff' }}>Footer</Layout.Footer>
          </Layout>
        </Layout>
      ),
    },
    {
      title: '可折叠侧边栏',
      code: `<Layout style={{ minHeight: '240px' }}>\n  <Layout.Sider\n    collapsible\n    defaultCollapsed={false}\n    width={160}\n    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}\n  >\n    Sider\n  </Layout.Sider>\n  <Layout>\n    <Layout.Header style={{ background: '#e8eef5' }}>Header</Layout.Header>\n    <Layout.Content style={{ background: '#f5f8fb' }}>Content</Layout.Content>\n  </Layout>\n</Layout>`,
      render: (
        <Layout style={{ minHeight: '240px' }}>
          <Layout.Sider
            collapsible
            defaultCollapsed={false}
            width={160}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            Sider
          </Layout.Sider>
          <Layout>
            <Layout.Header style={{ background: '#e8eef5' }}>Header</Layout.Header>
            <Layout.Content style={{ background: '#f5f8fb' }}>Content</Layout.Content>
          </Layout>
        </Layout>
      ),
    },
  ],
  api: [
    { group: "Header", prop: 'height', desc: '顶部高度', type: 'string | number', default: '64px' },
    { group: "Sider", prop: 'width', desc: '侧边栏宽度', type: 'string | number', default: '200px' },
    { group: "Sider", prop: 'collapsedWidth', desc: '折叠时宽度', type: 'string | number', default: '64px' },
    { group: "Sider", prop: 'collapsible', desc: '是否可折叠', type: 'boolean', default: 'false' },
    { group: "Sider", prop: 'collapsed', desc: '当前是否折叠（受控）', type: 'boolean', default: 'false' },
    { group: "Sider", prop: 'defaultCollapsed', desc: '默认是否折叠', type: 'boolean', default: 'false' },
    { group: "Sider", prop: 'onCollapse', desc: '折叠状态变化回调', type: 'function(collapsed)', default: '-' },
  ],
};

export default layoutDemo;
