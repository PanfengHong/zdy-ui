import { Link } from 'react-router-dom';
import Icon from '../../components/shared/Icon/Icon';
import './Apps.css';

const AppsPage = () => (
  <div className="apps-page">
    <div className="apps-page-inner">
      <span className="apps-page-badge">
        <Icon type="component" size={14} />
        应用示例
      </span>
      <h1 className="apps-page-title">应用</h1>
      <p className="apps-page-desc">
        基于 Zdy Design 构建的完整业务场景示例，点击卡片即可进入体验。
      </p>

      <div className="apps-card-list">
        <Link className="apps-card" to="/admin">
          <span className="apps-card-icon">
            <Icon type="monitor" size={30} color="currentColor" />
          </span>
          <span className="apps-card-body">
            <span className="apps-card-title">中后台管理系统</span>
            <span className="apps-card-desc">
              包含仪表盘、用户列表、表单页与设置页，展示组件在真实业务中的组合方式。
            </span>
          </span>
          <span className="apps-card-footer">
            <span>React · TypeScript</span>
            <Icon type="chevron-right" size={16} />
          </span>
        </Link>
      </div>
    </div>
  </div>
);

export default AppsPage;
