import React, { useState } from 'react';
import Icon from '../../../components/shared/Icon/Icon';
import { highlightCode } from '../highlightCode';
import '../codeBlock.css';
import './DemoBlock.less';

interface DemoBlockProps {
  title?: string;
  code: string;
  children: React.ReactNode;
}

const DemoBlock: React.FC<DemoBlockProps> = ({ title, code, children }) => {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={`demo-block ${expanded ? 'demo-block--expanded' : ''}`}>
      <div className="demo-block-header">
        {title && <span className="demo-block-title">{title}</span>}
        <button
          className={`demo-block-toggle ${expanded ? 'is-active' : ''}`}
          type="button"
          aria-label={expanded ? '收起代码' : '查看代码'}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <Icon type="code" size={14} />
          <span>{expanded ? '收起代码' : '查看代码'}</span>
        </button>
      </div>
      <div className="demo-block-preview">{children}</div>
      <div className={`demo-block-code ${expanded ? 'expanded' : ''}`}>
        <div className="demo-block-code-inner">
          <div className="demo-block-code-toolbar">
            <span className="demo-block-code-label">示例代码</span>
            <button className="demo-block-copy" type="button" onClick={handleCopy}>
              <Icon type={copied ? 'check' : 'copy'} size={14} />
              <span>{copied ? '已复制' : '复制代码'}</span>
            </button>
          </div>
          <pre className="docs-code-block demo-block-code-content">
            <code dangerouslySetInnerHTML={{ __html: highlightCode(code) }} />
          </pre>
        </div>
      </div>
    </div>
  );
};

export default DemoBlock;
