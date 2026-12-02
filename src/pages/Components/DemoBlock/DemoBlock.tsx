import React, { useState } from 'react';
import Icon from '../../../components/shared/Icon/Icon';
import { highlightCode } from '../highlightCode';
import './DemoBlock.less';

interface DemoBlockProps {
  title?: string;
  code: string;
  children: React.ReactNode;
}

const DemoBlock: React.FC<DemoBlockProps> = ({ title, code, children }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="demo-block">
      <div className="demo-block-header">
        {title && <span className="demo-block-title">{title}</span>}
        <button
          className="demo-block-toggle"
          type="button"
          title="查看代码"
          aria-label="查看代码"
          onClick={() => setExpanded(!expanded)}
        >
          <Icon type="code" size={14} />
        </button>
      </div>
      <div className="demo-block-body">
        <div className="demo-block-preview">{children}</div>
        <div className={`demo-block-code ${expanded ? 'expanded' : ''}`}>
          <pre className="demo-block-code-content">
            <code dangerouslySetInnerHTML={{ __html: highlightCode(code) }} />
          </pre>
        </div>
      </div>
    </div>
  );
};

export default DemoBlock;
