import { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import type { BaseDialogProps } from './types';
import Icon from '../Icon';
import Button from '../Button';

import './Dialog.less';

const Dialog = ({
  visible = false,
  title,
  icon,
  extra,
  width = 520,
  closable = true,
  mask = true,
  maskClosable = true,
  draggable = true,
  maximizable = false,
  onMaximizeChange,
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
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [maximized, setMaximized] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef({ startX: 0, startY: 0, x: 0, y: 0 });

  // 关闭/重新打开时重置位置与最大化状态（在渲染阶段同步 props 变化）
  const [prevVisible, setPrevVisible] = useState(visible);
  if (prevVisible !== visible) {
    setPrevVisible(visible);
    setOffset({ x: 0, y: 0 });
    setMaximized(false);
    setDragging(false);
  }

  useEffect(() => {
    if (!dragging) return;

    const handleMove = (event: MouseEvent) => {
      const origin = dragOrigin.current;
      setOffset({
        x: origin.x + event.clientX - origin.startX,
        y: origin.y + event.clientY - origin.startY
      });
    };
    const handleUp = () => setDragging(false);

    document.body.style.userSelect = 'none';
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      document.body.style.userSelect = '';
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [dragging]);

  const handleHeaderMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!draggable || maximized) return;
    // 点击标题栏内的按钮不触发拖拽
    if ((event.target as HTMLElement).closest('button')) return;
    event.preventDefault();
    dragOrigin.current = {
      startX: event.clientX,
      startY: event.clientY,
      x: offset.x,
      y: offset.y
    };
    setDragging(true);
  };

  const handleToggleMaximize = () => {
    const next = !maximized;
    setMaximized(next);
    setOffset({ x: 0, y: 0 });
    setDragging(false);
    onMaximizeChange?.(next);
  };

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
            className={classNames(
              'zdy-dialog',
              {
                'zdy-dialog--draggable': draggable && !maximized,
                'zdy-dialog--maximized': maximized
              },
              className
            )}
            style={
              maximized
                ? { ...style, width: '100%', height: '100%', transform: 'none' }
                : {
                    ...style,
                    width: widthStyle,
                    transform: `translate(${offset.x}px, ${offset.y}px)`
                  }
            }
          >
            <div className="zdy-dialog-header" onMouseDown={handleHeaderMouseDown}>
              <div className="zdy-dialog-header-main">
                {icon && <span className="zdy-dialog-icon">{icon}</span>}
                {title && <div className="zdy-dialog-title">{title}</div>}
              </div>
              {(extra || closable || maximizable) && (
                <div className="zdy-dialog-header-actions">
                  {extra}
                  {maximizable && (
                    <button
                      type="button"
                      className="zdy-dialog-maximize"
                      onClick={handleToggleMaximize}
                      aria-label={maximized ? '还原' : '最大化'}
                    >
                      <Icon type={maximized ? 'minimize' : 'maximize'} size={16} />
                    </button>
                  )}
                  {closable && (
                    <button
                      type="button"
                      className="zdy-dialog-close"
                      onClick={handleClose}
                      aria-label="关闭"
                    >
                      <Icon type="close" size={16} />
                    </button>
                  )}
                </div>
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
