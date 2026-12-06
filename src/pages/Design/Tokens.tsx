import Table from '../../components/pc/Table/Table';
import type { TableColumn, TableRecord } from '../../components/pc/Table/types';
import { highlightCode } from '../Components/highlightCode';

interface TokenRow {
  name: string;
  value: string;
  alias?: string;
  note?: string;
  swatch?: string;
}

interface SemanticRow {
  name: string;
  light: string;
  dark: string;
  mapsTo: string;
}

const tokenColumns: TableColumn[] = [
  {
    title: '令牌',
    dataIndex: 'name',
    width: 240,
    render: value => <code>{String(value)}</code>
  },
  {
    title: '默认值',
    dataIndex: 'value',
    render: (value, record) => (
      <span className="token-value">
        {record.swatch ? <i className="token-swatch" style={{ background: String(record.swatch) }} /> : null}
        <code>{String(value)}</code>
      </span>
    )
  },
  {
    title: 'Less 别名',
    dataIndex: 'alias',
    render: value => (value ? <code>{String(value)}</code> : <span className="token-empty">—</span>)
  },
  {
    title: '说明',
    dataIndex: 'note',
    render: value => String(value ?? '') || '—'
  }
];

const toTokenRecords = (rows: TokenRow[]): TableRecord[] =>
  rows.map(row => ({ ...row, key: row.name }));

const TokenTable = ({ rows }: { rows: TokenRow[] }) => (
  <div className="token-table-wrap">
    <Table columns={tokenColumns} dataSource={toTokenRecords(rows)} bordered={false} />
  </div>
);

const brandTokens: TokenRow[] = [
  { name: '--zdy-color-primary', value: '#1890ff', alias: '@primary-color', swatch: '#1890ff', note: '组件中高频使用，约 39 处' },
  { name: '--zdy-color-primary-hover', value: '#40a9ff', alias: '@primary-color-hover', swatch: '#40a9ff' },
  { name: '--zdy-color-primary-active', value: '#096dd9', alias: '@primary-color-active', swatch: '#096dd9' },
  { name: '--zdy-color-primary-light', value: '#e6f7ff', alias: '@primary-color-light', swatch: '#e6f7ff', note: 'variables.less 有两处定义，后者 var() 生效' },
  { name: '--zdy-color-primary-bg-hover', value: '#f0f5ff', swatch: '#f0f5ff' },
  { name: '--zdy-color-primary-bg-active', value: '#e0ebff', swatch: '#e0ebff' },
  { name: '--zdy-color-link-active', value: '#0f5bc4', swatch: '#0f5bc4' },
  { name: '--zdy-color-white', value: '#fff', swatch: '#fff', note: '用于反色文字与图标' },
];

const functionalTokens: TokenRow[] = [
  { name: '--zdy-color-success', value: '#52c41a', alias: '@success-color', swatch: '#52c41a' },
  { name: '--zdy-color-success-active', value: '#389e0d', swatch: '#389e0d' },
  { name: '--zdy-color-warning', value: '#faad14', alias: '@warning-color', swatch: '#faad14' },
  { name: '--zdy-color-warning-active', value: '#d48806', swatch: '#d48806' },
  { name: '--zdy-color-error', value: '#f5222d', alias: '@error-color', swatch: '#f5222d', note: '与 danger 是两个不同令牌' },
  { name: '--zdy-color-danger', value: '#ff4d4f', swatch: '#ff4d4f', note: 'Color 设计页展示的是此值' },
  { name: '--zdy-color-info', value: '#1890ff', swatch: '#1890ff', note: '已定义，组件中暂未使用' },
];

const textTokens: TokenRow[] = [
  { name: '--zdy-text-color', value: 'var(--foreground, #333)', alias: '@text-color', note: '跟随主题，未加载主题时使用 #333' },
  { name: '--zdy-text-color-secondary', value: 'var(--muted-foreground, #666)', alias: '@text-color-secondary', note: '跟随主题，回落值 #666' },
  { name: '--zdy-text-color-disabled', value: '#999', alias: '@text-color-disabled' },
  { name: '--zdy-text-color-quaternary', value: '#bfbfbf', alias: '@placeholder-color', note: '占位符文字' },
];

const backgroundTokens: TokenRow[] = [
  { name: '--zdy-bg-container', value: 'var(--background, #fff)', note: '容器背景，跟随主题' },
  { name: '--zdy-bg-hover', value: 'var(--hover, #f5f5f5)', alias: '@background-color-hover', note: '约 52 处引用' },
  { name: '--zdy-bg-light', value: 'var(--secondary, #fafafa)', note: '弱背景 / 选中底' },
];

const borderTokens: TokenRow[] = [
  { name: '--zdy-border-color', value: 'var(--input, #d9d9d9)', alias: '@border-color' },
  { name: '--zdy-border-color-strong', value: 'var(--border, #e8e8e8)', alias: '@border-color-strong' },
  { name: '--zdy-border-color-split', value: 'var(--border-subtle, #f0f0f0)', alias: '@border-color-split', note: '分割线，约 27 处引用' },
];

const radiusTokens: TokenRow[] = [
  { name: '--zdy-border-radius-sm', value: '4px', alias: '@border-radius / @border-radius-sm' },
  { name: '--zdy-border-radius-base', value: '5px', alias: '@border-radius-base', note: 'Border 设计页静态展示为 4px' },
  { name: '--zdy-border-radius-lg', value: '8px', alias: '@border-radius-lg' },
  { name: '--zdy-border-radius-round', value: '20px', note: '已定义，组件中暂未使用' },
];

const shadowTokens: TokenRow[] = [
  { name: '--zdy-shadow-sm', value: '0 1px 4px rgba(0, 0, 0, 0.06)', alias: '@shadow-sm' },
  { name: '--zdy-shadow-base', value: '0 2px 8px rgba(0, 0, 0, 0.15)', alias: '@box-shadow' },
  { name: '--zdy-shadow-md', value: '0 4px 12px rgba(0, 0, 0, 0.15)', alias: '@shadow-md', note: '与 Shadow 设计页多层阴影不同' },
  { name: '--zdy-shadow-primary', value: '0 4px 12px rgba(24, 144, 255, 0.4)' },
  { name: '--zdy-shadow-primary-sm', value: '0 2px 6px rgba(24, 144, 255, 0.3)' },
  { name: '--zdy-shadow-success', value: '0 4px 12px rgba(82, 196, 26, 0.4)' },
  { name: '--zdy-shadow-warning', value: '0 4px 12px rgba(255, 152, 0, 0.4)' },
  { name: '--zdy-shadow-danger', value: '0 4px 12px rgba(245, 108, 108, 0.4)' },
];

const pcFontTokens: TokenRow[] = [
  { name: '--zdy-font-size-small', value: '12px', alias: '@pc-font-size-small' },
  { name: '--zdy-font-size-base', value: '14px', alias: '@pc-font-size-base' },
  { name: '--zdy-font-size-large', value: '16px', alias: '@pc-font-size-large' },
];

const mobileFontTokens: TokenRow[] = [
  { name: '--zdy-font-size-mobile-small', value: '14px', alias: '@mobile-font-size-small' },
  { name: '--zdy-font-size-mobile-base', value: '16px', alias: '@mobile-font-size-base' },
  { name: '--zdy-font-size-mobile-large', value: '18px', alias: '@mobile-font-size-large' },
];

const zIndexTokens: TokenRow[] = [
  { name: '--zdy-z-index-dropdown', value: '1000', alias: '@z-index-dropdown' },
  { name: '--zdy-z-index-tooltip', value: '1000', alias: '@z-index-tooltip' },
  { name: '--zdy-z-index-modal', value: '1000', note: '已定义，组件中暂未使用' },
  { name: '--zdy-z-index-message', value: '1010', note: '已定义，组件中暂未使用' },
];

const semanticRows: SemanticRow[] = [
  { name: '--background', light: 'oklch(1 0 0)', dark: 'oklch(0.145 0 0)', mapsTo: '--zdy-bg-container' },
  { name: '--foreground', light: 'lab(2.75381% 0 0)', dark: 'oklch(0.985 0 0)', mapsTo: '--zdy-text-color' },
  { name: '--muted-foreground', light: 'oklch(0.556 0 0)', dark: 'oklch(0.708 0 0)', mapsTo: '--zdy-text-color-secondary' },
  { name: '--secondary', light: 'oklch(0.97 0 0)', dark: 'oklch(0.269 0 0)', mapsTo: '--zdy-bg-light' },
  { name: '--hover', light: 'oklch(0.97 0 0)', dark: 'oklch(0.269 0 0)', mapsTo: '--zdy-bg-hover' },
  { name: '--input', light: 'lab(90.952% 0 -0.0000119209)', dark: 'oklch(0.269 0 0)', mapsTo: '--zdy-border-color' },
  { name: '--border', light: 'lab(90.952% 0 -0.0000119209)', dark: 'oklch(0.269 0 0)', mapsTo: '--zdy-border-color-strong' },
  { name: '--border-subtle', light: 'oklch(0.922 0 0)', dark: 'oklch(0.269 0 0)', mapsTo: '--zdy-border-color-split' },
  { name: '--radius', light: '0.5rem', dark: '0.5rem', mapsTo: '全局圆角，非 --zdy-* 令牌' },
  { name: '--spacing', light: '0.25rem', dark: '0.25rem', mapsTo: '间距基础单位，非 --space-*' },
  { name: '--font-weight-normal', light: '400', dark: '400', mapsTo: '全局字重' },
  { name: '--font-weight-medium', light: '500', dark: '500', mapsTo: '全局字重' },
  { name: '--font-weight-semibold', light: '600', dark: '600', mapsTo: '全局字重' },
  { name: '--font-weight-bold', light: '700', dark: '700', mapsTo: '全局字重' },
  { name: '--font-weight-extrabold', light: '800', dark: '800', mapsTo: '全局字重' },
  { name: '--selected-bg', light: 'rgba(24, 144, 255, 0.06)', dark: 'rgba(24, 144, 255, 0.06)', mapsTo: '选中态背景' },
  { name: '--selected-bg-hover', light: 'rgba(24, 144, 255, 0.1)', dark: 'rgba(24, 144, 255, 0.1)', mapsTo: '选中态 hover' },
];

const semanticColumns: TableColumn[] = [
  { title: '语义变量', dataIndex: 'name', width: 220, render: value => <code>{String(value)}</code> },
  { title: '亮色默认值', dataIndex: 'light', render: value => <code>{String(value)}</code> },
  { title: '暗色值', dataIndex: 'dark', render: value => <code>{String(value)}</code> },
  { title: '映射', dataIndex: 'mapsTo' }
];

const semanticRecords: TableRecord[] = semanticRows.map(row => ({ ...row, key: row.name }));

const localTokens: TokenRow[] = [
  { name: '--zdy-mobile-grid-columns', value: 'columns', note: 'MGrid.tsx 内联设置，控制栅格列数' },
  { name: '--zdy-popover-arrow-x', value: 'number', note: 'Popover.tsx 内联设置，定位箭头' },
  { name: '--zdy-popover-arrow-y', value: 'number', note: 'Popover.tsx 内联设置，定位箭头' },
  { name: '--zdy-mobile-message-safe-top', value: '62.5px', note: 'IPhoneFrame.css 中定义的预览安全区' },
];

const usageCode = `@import '../../styles/variables.less';

.zdy-button {
  color: var(--zdy-color-white);
  background: var(--zdy-color-primary);
  border: 1px solid var(--zdy-border-color);
  border-radius: @border-radius-sm;
  font-size: @pc-font-size-base;
}`;

const readTokenCode = `const styles = getComputedStyle(document.documentElement);
const primary = styles.getPropertyValue('--zdy-color-primary').trim();
const text = styles.getPropertyValue('--zdy-text-color').trim();`;

const usageHtml = highlightCode(usageCode);
const readTokenHtml = highlightCode(readTokenCode);

const DesignTokensPage = () => {
  return (
    <section className="design-section">
      <h2>CSS</h2>
      <div className="design-content">
        <p>
          Zdy Design 的样式值通过分层令牌管理：基础语义变量负责主题切换，
          <code>--zdy-*</code> 作为组件唯一输出层，Less 变量为编译期别名，组件再按需要使用局部变量。
          这样既保留了 CSS 变量的运行时可覆盖能力，也兼容 <code>darken()</code> 等编译期颜色函数。
        </p>

        <div className="token-layers">
          <div className="token-layer">
            <strong>① 基础语义层</strong>
            <span>global.less 定义 --background、--foreground 等主题变量，并提供 .dark 暗色覆盖。</span>
          </div>
          <div className="token-layer">
            <strong>② 令牌输出层</strong>
            <span>tokens.less 在 :root 暴露 47 个 --zdy-* 令牌，语义令牌通过 var() 回落到内置值。</span>
          </div>
          <div className="token-layer">
            <strong>③ 编译期别名层</strong>
            <span>variables.less 提供 @text-color、@primary-color 等别名，供组件 Less 文件直接引用。</span>
          </div>
          <div className="token-layer">
            <strong>④ 组件局部层</strong>
            <span>组件内部变量与内联 CSS 变量处理局部尺寸、箭头位置等专用参数。</span>
          </div>
        </div>

        <h3>令牌全景</h3>
        <p>下表覆盖 tokens.less 中定义的全部 <code>--zdy-*</code> 令牌。“ Less 别名”为空表示组件直接使用 CSS 变量。</p>

        <h4>品牌色</h4>
        <TokenTable rows={brandTokens} />
        <h4>功能色</h4>
        <TokenTable rows={functionalTokens} />
        <h4>文本</h4>
        <TokenTable rows={textTokens} />
        <h4>背景</h4>
        <TokenTable rows={backgroundTokens} />
        <h4>边框</h4>
        <TokenTable rows={borderTokens} />
        <h4>圆角</h4>
        <TokenTable rows={radiusTokens} />
        <h4>阴影</h4>
        <TokenTable rows={shadowTokens} />
        <h4>字号 · PC</h4>
        <TokenTable rows={pcFontTokens} />
        <h4>字号 · Mobile</h4>
        <TokenTable rows={mobileFontTokens} />
        <h4>层级</h4>
        <TokenTable rows={zIndexTokens} />

        <h3>基础语义变量与主题</h3>
        <p>
          global.less 采用 shadcn 风格的语义变量。应用方覆盖 <code>:root</code> 或给根元素加
          <code>.dark</code> 后，映射到 <code>--zdy-*</code> 的文本、背景和边框令牌会同步变化。
        </p>
        <div className="token-table-wrap">
          <Table columns={semanticColumns} dataSource={semanticRecords} bordered={false} />
        </div>

        <h3>使用方式</h3>
        <p>组件样式引入 variables.less，然后混用 Less 别名与 CSS 变量：</p>
        <pre className="design-code design-code--syntax">
          <code dangerouslySetInnerHTML={{ __html: usageHtml }} />
        </pre>
        <p>需要在运行时读取令牌值时，可直接从根元素读取计算样式：</p>
        <pre className="design-code design-code--syntax">
          <code dangerouslySetInnerHTML={{ __html: readTokenHtml }} />
        </pre>

        <div className="token-callout">
          <strong>主题覆盖链</strong>
          <p>
            覆盖 --background / --foreground / --hover / --input / --border 等语义变量
            → --zdy-* 语义令牌自动跟随 → 组件中的 var(--zdy-*) 与 Less 别名同步生效。
          </p>
          <p>
            品牌色和功能色保留具体色值，因为 darken()、fade() 等 LESS 函数无法解析 CSS 变量；
            因此使用这些函数的组件不会自动跟随主题改色。
          </p>
        </div>

        <h3>组件局部变量</h3>
        <p>以下变量不是全局令牌，而是组件在运行时或局部样式中传递的参数：</p>
        <TokenTable rows={localTokens} />

        <h3>当前实现中的注意点</h3>
        <ul>
          <li><code>--space-*</code> 并不存在于令牌文件中，间距设计页使用的是历史命名。</li>
          <li><code>@primary-color-light</code> 在 variables.less 中定义两次，后定义的 <code>var()</code> 版本生效。</li>
          <li><code>--zdy-color-error</code> 与 <code>--zdy-color-danger</code> 是两个不同值，使用时需区分。</li>
          <li>圆角 base 令牌为 <code>5px</code>，边框设计页静态展示为 <code>4px</code>；阴影设计页的多层值与 <code>--zdy-shadow-*</code> 也不同。</li>
          <li>动效时长和缓动曲线目前没有令牌化，仍由各组件在 Less 中定义。</li>
        </ul>
      </div>
    </section>
  );
};

export default DesignTokensPage;
