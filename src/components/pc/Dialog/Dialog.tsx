import classNames from 'classnames';
import type { BaseDialogProps } from './types';
import Icon from '../Icon';
import Button from '../Button';

import './Dialog.less';

const Dialog = ({
  visible = false,
  title,
  description,
  icon,
  extra,
  width = 520,
  closable = true,
  mask = true,
  maskClosable = true,
  onClose,
  footer,
  onOk,
  onCancel,
  okText = '确定',
  cancelText = '取消',
  confirmLoading = false,
  okButtonProps,
  cancelButtonProps,
  children,
  className,
  style
}: BaseDialogProps) => {
  const handleMaskClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && maskClosable && onClose) {
      onClose();
    }
  };

  const handleClose = () => {
    onClose?.();
  };

  const handleCancel = () => {
    (onCancel ?? onClose)?.();
  };

  const handleOk = () => {
    (onOk ?? onClose)?.();
  };

  // footer 未传时渲染默认的取消/确定按钮；传 null 可完全隐藏底部
  const footerContent =
    footer === null
      ? null
      : footer !== undefined
        ? footer
        : (
            <>
              <Button {...cancelButtonProps} onClick={handleCancel}>
                {cancelText}
              </Button>
              <Button
                type="primary"
                {...okButtonProps}
                loading={confirmLoading || okButtonProps?.loading}
                onClick={handleOk}
              >
                {okText}
              </Button>
            </>
          );

  const widthStyle = typeof width === 'number' ? `${width}px` : width;

  return (
    <>
      {visible && mask && (
        <div className="zdy-dialog-mask" onClick={handleMaskClick} />
      )}
      {visible && (
        <div className="zdy-dialog-wrap">
          <div
            className={classNames('zdy-dialog', className)}
            style={{ ...style, width: widthStyle }}
          >
            <div className="zdy-dialog-header">
              <div className="zdy-dialog-header-title-row">
                <div className="zdy-dialog-header-main">
                  {icon && <span className="zdy-dialog-icon">{icon}</span>}
                  {title && <div className="zdy-dialog-title">{title}</div>}
                </div>
                {(extra || closable) && (
                  <div className="zdy-dialog-header-actions">
                    {extra}
                    {closable && (
                      <button className="zdy-dialog-close" onClick={handleClose}>
                        <Icon type="close" size={16} />
                      </button>
                    )}
                  </div>
                )}
              </div>
              {description && (
                <div className="zdy-dialog-description">{description}</div>
              )}
            </div>
            <div className="zdy-dialog-body">
              {children}
            </div>
            {footerContent ? (
              <div className="zdy-dialog-footer">
                {footerContent}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </>
  );
};

export default Dialog;
