import type { DemoConfig } from '../../../pages/Components/Demo/types';
import Grid from './Grid';

const gridDemo: DemoConfig = {
  demos: [
    {
      title: '基础栅格',
      code: `<Grid.Row style={{ marginBottom: '10px' }}>\n  <Grid.Col span={24}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-24</div>\n  </Grid.Col>\n</Grid.Row>\n<Grid.Row style={{ marginBottom: '10px' }}>\n  <Grid.Col span={12}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-12</div>\n  </Grid.Col>\n  <Grid.Col span={12}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-12</div>\n  </Grid.Col>\n</Grid.Row>\n<Grid.Row>\n  <Grid.Col span={8}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-8</div>\n  </Grid.Col>\n  <Grid.Col span={8}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-8</div>\n  </Grid.Col>\n  <Grid.Col span={8}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-8</div>\n  </Grid.Col>\n</Grid.Row>`,
      render: (
        <>
          <Grid.Row style={{ marginBottom: '10px' }}>
            <Grid.Col span={24}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-24</div>
            </Grid.Col>
          </Grid.Row>
          <Grid.Row style={{ marginBottom: '10px' }}>
            <Grid.Col span={12}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-12</div>
            </Grid.Col>
            <Grid.Col span={12}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-12</div>
            </Grid.Col>
          </Grid.Row>
          <Grid.Row>
            <Grid.Col span={8}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-8</div>
            </Grid.Col>
            <Grid.Col span={8}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-8</div>
            </Grid.Col>
            <Grid.Col span={8}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-8</div>
            </Grid.Col>
          </Grid.Row>
        </>
      ),
    },
    {
      title: '间距栅格',
      code: `<Grid.Row gutter={32}>\n  <Grid.Col span={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>\n  </Grid.Col>\n  <Grid.Col span={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>\n  </Grid.Col>\n  <Grid.Col span={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>\n  </Grid.Col>\n  <Grid.Col span={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>\n  </Grid.Col>\n</Grid.Row>`,
      render: (
        <Grid.Row gutter={32}>
          <Grid.Col span={6}>
            <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>
          </Grid.Col>
          <Grid.Col span={6}>
            <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>
          </Grid.Col>
          <Grid.Col span={6}>
            <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>
          </Grid.Col>
          <Grid.Col span={6}>
            <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>
          </Grid.Col>
        </Grid.Row>
      ),
    },
    {
      title: '偏移栅格',
      code: `<Grid.Row>\n  <Grid.Col span={8}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-8</div>\n  </Grid.Col>\n  <Grid.Col span={8} offset={8}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-8 offset-8</div>\n  </Grid.Col>\n</Grid.Row>`,
      render: (
        <Grid.Row>
          <Grid.Col span={8}>
            <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-8</div>
          </Grid.Col>
          <Grid.Col span={8} offset={8}>
            <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-8 offset-8</div>
          </Grid.Col>
        </Grid.Row>
      ),
    },
    {
      title: '对齐方式',
      code: `<Grid.Row justify="center" style={{ marginBottom: '10px' }}>\n  <Grid.Col span={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>\n  </Grid.Col>\n  <Grid.Col span={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>\n  </Grid.Col>\n</Grid.Row>\n<Grid.Row justify="end" style={{ marginBottom: '10px' }}>\n  <Grid.Col span={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>\n  </Grid.Col>\n  <Grid.Col span={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>\n  </Grid.Col>\n</Grid.Row>\n<Grid.Row justify="space-between">\n  <Grid.Col span={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>\n  </Grid.Col>\n  <Grid.Col span={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>\n  </Grid.Col>\n</Grid.Row>`,
      render: (
        <>
          <Grid.Row justify="center" style={{ marginBottom: '10px' }}>
            <Grid.Col span={6}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>
            </Grid.Col>
            <Grid.Col span={6}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>
            </Grid.Col>
          </Grid.Row>
          <Grid.Row justify="end" style={{ marginBottom: '10px' }}>
            <Grid.Col span={6}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>
            </Grid.Col>
            <Grid.Col span={6}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>
            </Grid.Col>
          </Grid.Row>
          <Grid.Row justify="space-between">
            <Grid.Col span={6}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>
            </Grid.Col>
            <Grid.Col span={6}>
              <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>col-6</div>
            </Grid.Col>
          </Grid.Row>
        </>
      ),
    },
    {
      title: '响应式布局',
      code: `<Grid.Row>\n  <Grid.Col xs={24} sm={12} md={8} lg={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>响应式列</div>\n  </Grid.Col>\n  <Grid.Col xs={24} sm={12} md={8} lg={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>响应式列</div>\n  </Grid.Col>\n  <Grid.Col xs={24} sm={12} md={8} lg={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>响应式列</div>\n  </Grid.Col>\n  <Grid.Col xs={24} sm={12} md={8} lg={6}>\n    <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>响应式列</div>\n  </Grid.Col>\n</Grid.Row>`,
      render: (
        <Grid.Row>
          <Grid.Col xs={24} sm={12} md={8} lg={6}>
            <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>响应式列</div>
          </Grid.Col>
          <Grid.Col xs={24} sm={12} md={8} lg={6}>
            <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>响应式列</div>
          </Grid.Col>
          <Grid.Col xs={24} sm={12} md={8} lg={6}>
            <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>响应式列</div>
          </Grid.Col>
          <Grid.Col xs={24} sm={12} md={8} lg={6}>
            <div style={{ backgroundColor: 'var(--zdy-color-primary)', color: '#fff', padding: '16px', textAlign: 'center' }}>响应式列</div>
          </Grid.Col>
        </Grid.Row>
      ),
    },
  ],
  api: [
    { group: "Row", prop: 'gutter', desc: '栅格间距', type: 'number | object', default: '0' },
    { group: "Row", prop: 'justify', desc: '水平对齐方式', type: "'start' | 'end' | 'center' | 'space-around' | 'space-between'", default: 'start' },
    { group: "Row", prop: 'align', desc: '垂直对齐方式', type: "'top' | 'middle' | 'bottom'", default: 'top' },
    { group: "Col", prop: 'span', desc: '栅格占位格数', type: 'number | string', default: '-' },
    { group: "Col", prop: 'offset', desc: '栅格偏移格数', type: 'number | string', default: '0' },
    { group: "Col", prop: 'push', desc: '向右移动格数', type: 'number | string', default: '0' },
    { group: "Col", prop: 'pull', desc: '向左移动格数', type: 'number | string', default: '0' },
    { group: "Col", prop: 'xs', desc: '超小屏响应式', type: 'number | string | object', default: '-' },
    { group: "Col", prop: 'sm', desc: '小屏响应式', type: 'number | string | object', default: '-' },
    { group: "Col", prop: 'md', desc: '中屏响应式', type: 'number | string | object', default: '-' },
    { group: "Col", prop: 'lg', desc: '大屏响应式', type: 'number | string | object', default: '-' },
    { group: "Col", prop: 'xl', desc: '超大屏响应式', type: 'number | string | object', default: '-' },
  ],
};

export default gridDemo;
