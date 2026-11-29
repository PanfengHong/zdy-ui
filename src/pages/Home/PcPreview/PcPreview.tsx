import Icon from '../../../components/shared/Icon/Icon';
import './PcPreview.css';

interface PcPreviewProps {
  componentCount: number;
  mobileComponentCount: number;
  designGroupCount: number;
}

// PC 端浏览器窗口示意，样式独立于 Home.css
const PcPreview = ({ componentCount, mobileComponentCount, designGroupCount }: PcPreviewProps) => (
  <div className="home-pc-preview">
    <div className="home-browser">
      <div className="home-browser-bar">
        <span className="home-browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="home-browser-address">zdy-design / overview</span>
      </div>
      <div className="home-browser-body">
        <div className="home-browser-side">
          <span className="home-browser-logo" />
          <span className="home-browser-side-item active" />
          <span className="home-browser-side-item" />
          <span className="home-browser-side-item" />
          <span className="home-browser-side-item" />
          <span className="home-browser-side-item" />
        </div>
        <div className="home-browser-main">
          <div className="home-browser-head">
            <span className="home-browser-title">组件总览</span>
            <span className="home-browser-toolbar">
              <span className="home-browser-search">
                <Icon type="search" size={10} />
                搜索组件
              </span>
              <span className="home-browser-pill">v1.0.3</span>
              <span className="home-browser-avatar" />
            </span>
          </div>
          <div className="home-browser-stats">
            <div className="home-browser-stat">
              <strong>{componentCount}</strong>
              <span>PC 组件</span>
            </div>
            <div className="home-browser-stat">
              <strong>{mobileComponentCount}</strong>
              <span>移动组件</span>
            </div>
            <div className="home-browser-stat">
              <strong>{designGroupCount}</strong>
              <span>设计规范</span>
            </div>
          </div>
          <div className="home-browser-panel home-browser-panel--chart">
            <div className="home-browser-panel-head">
              <span>组件调用趋势</span>
              <em>近 7 天</em>
            </div>
            <div className="home-browser-chart">
              {[36, 58, 44, 72, 52, 88, 66].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
          <div className="home-browser-panel">
            <div className="home-browser-panel-head">
              <span>最近更新</span>
              <em>查看全部</em>
            </div>
            <div className="home-browser-rows">
              <div className="home-browser-row">
                <span>Button 按钮</span>
                <em className="is-success">已完成</em>
              </div>
              <div className="home-browser-row">
                <span>Table 表格</span>
                <em className="is-primary">进行中</em>
              </div>
              <div className="home-browser-row">
                <span>Form 表单</span>
                <em className="is-success">已完成</em>
              </div>
              <div className="home-browser-row">
                <span>Dialog 弹框</span>
                <em className="is-success">已完成</em>
              </div>
              <div className="home-browser-row">
                <span>Upload 上传</span>
                <em className="is-primary">进行中</em>
              </div>
            </div>
          </div>
          <div className="home-pc-dock">
            <div className="home-pc-dock-card">
              <span className="home-pc-dock-art home-pc-dock-art--button">
                <i />
                <i />
              </span>
              <span className="home-pc-dock-name">Button</span>
              <span className="home-pc-dock-desc">按钮 / 交互</span>
            </div>
            <div className="home-pc-dock-card">
              <span className="home-pc-dock-art home-pc-dock-art--table">
                <i />
                <i />
                <i />
              </span>
              <span className="home-pc-dock-name">Table</span>
              <span className="home-pc-dock-desc">表格 / 数据</span>
            </div>
            <div className="home-pc-dock-card">
              <span className="home-pc-dock-art home-pc-dock-art--form">
                <i />
                <i />
              </span>
              <span className="home-pc-dock-name">Form</span>
              <span className="home-pc-dock-desc">表单 / 校验</span>
            </div>
          </div>
          <div className="home-browser-foot">
            <span>共 {componentCount} 个组件</span>
            <span className="home-browser-pager">
              <i className="active" />
              <i />
              <i />
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default PcPreview;
