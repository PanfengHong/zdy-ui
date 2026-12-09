import React, { useCallback, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import Popover from '../Popover/Popover';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import type { PopconfirmProps } from './types';

import './Popconfirm.less';

const Popconfirm: React.FC<PopconfirmProps> = ({
  title,
  description,
  okText = '确定',
  cancelText = '取消',
  okType = 'primary',
  showCancel = true,
  icon,
  placement = 'top',
  disabled = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onConfirm,
  onCancel,
  className = '',
  style,
  children,
}) => {
  const isControlled = openProp !== undefined;
  const [innerOpen, setInnerOpen] = useState<boolean>(defaultOpen);
  const open = isControlled ? openProp! : innerOpen;
  const [loading, setLoading] = useState<boolean>(false);

  // 异步确认可能在组件卸载后完成，避免此时再更新 state
  const mountedRef = useRef<boolean>(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInnerOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const handleCancel = useCallback(() => {
    setOpen(false);
    onCancel?.();
  }, [setOpen, onCancel]);

  const handleConfirm = useCallback(() => {
    if (loading) return;
    const result = onConfirm?.();

    // 返回 Promise 时保持气泡打开，按钮进入 loading，结束后再关闭
    if (result && typeof (result as Promise<void>).then === 'function') {
      setLoading(true);
      (result as Promise<void>).then(
        () => {
          if (!mountedRef.current) return;
          setLoading(false);
          setOpen(false);
        },
        () => {
          // 失败时保留气泡，方便用户重试
          if (mountedRef.current) setLoading(false);
        }
      );
      return;
    }

    setOpen(false);
  }, [loading, onConfirm, setOpen]);

  const content = (
    <div className={classNames('zdy-popconfirm', className)} style={style}>
      <div className="zdy-popconfirm-body">
        {icon !== null && (
          <span className="zdy-popconfirm-icon">
            {icon ?? <Icon type="circle-exclamation-point" size={16} color="#faad14" />}
          </span>
        )}
        <div className="zdy-popconfirm-text">
          <div className="zdy-popconfirm-title">{title}</div>
          {description != null && (
            <div className="zdy-popconfirm-description">{description}</div>
          )}
        </div>
      </div>
      <div className="zdy-popconfirm-actions">
        {showCancel && (
          <Button size="small" onClick={handleCancel}>
            {cancelText}
          </Button>
        )}
        <Button size="small" type={okType} loading={loading} onClick={handleConfirm}>
          {okText}
        </Button>
      </div>
    </div>
  );

  return (
    <Popover
      trigger="click"
      placement={placement}
      open={open}
      onOpenChange={setOpen}
      disabled={disabled || loading}
      destroyOnHide
      content={content}
    >
      {children}
    </Popover>
  );
};

export default Popconfirm;
