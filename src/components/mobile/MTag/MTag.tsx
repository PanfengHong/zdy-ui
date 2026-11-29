import React, { useCallback } from 'react';
import classNames from 'classnames';
import Icon from '../../shared/Icon/Icon';
import { useControllableState } from '../../../hooks/useControllableState';
import type { MTagProps, MCheckableTagProps, MTagColor, MTagStatus } from './types';

import './MTag.less';

const PRESET_COLORS: MTagColor[] = ['default', 'primary', 'success', 'processing', 'error', 'warning'];
const STATUS_LIST: MTagStatus[] = ['default', 'success', 'processing', 'error', 'warning'];

// 支持 hex / rgb / rgba / hsl 自定义颜色
const isCssColor = (color: string): boolean =>
  /^(#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$|rgb[a]?\(|hsl)/i.test(color);

const MTag: React.FC<MTagProps> & {
  CheckableTag: React.FC<MCheckableTagProps>;
} = ({
  children,
  color = 'default',
  status,
  closable = false,
  closeIcon,
  visible: controlledVisible,
  defaultVisible = true,
  bordered = true,
  icon,
  size = 'default',
  onClick,
  onClose,
  onChange,
  className = '',
  style
}) => {
  const [visible, setVisible] = useControllableState<boolean>({
    value: controlledVisible,
    defaultValue: defaultVisible,
    onChange
  });

  const handleClose = useCallback((event: React.MouseEvent<HTMLSpanElement>) => {
    event.stopPropagation();
    onClose?.(event);
    setVisible(false);
  }, [onClose, setVisible]);

  if (!visible) return null;

  const resolvedColor = status ?? color;
  const isPreset = PRESET_COLORS.includes(resolvedColor as MTagColor);
  const isCustomColor = !isPreset && isCssColor(String(resolvedColor));

  const tagStyle: React.CSSProperties | undefined = isCustomColor
    ? {
      backgroundColor: 'transparent',
      borderColor: String(resolvedColor),
      color: String(resolvedColor),
      ...style
    }
    : style;

  const classes = classNames(
    'zdy-mobile-tag',
    isPreset && `zdy-mobile-tag--color-${resolvedColor}`,
    status && `zdy-mobile-tag--status-${status}`,
    `zdy-mobile-tag--size-${size}`,
    {
      'zdy-mobile-tag--bordered': bordered,
      'zdy-mobile-tag--closable': closable,
      'zdy-mobile-tag--clickable': !!onClick
    },
    className
  );

  return (
    <span className={classes} style={tagStyle} onClick={onClick}>
      {status && STATUS_LIST.includes(status) && <span className="zdy-mobile-tag-status-dot" />}
      {icon && <span className="zdy-mobile-tag-icon">{icon}</span>}
      <span className="zdy-mobile-tag-content">{children}</span>
      {closable && (
        <span
          className="zdy-mobile-tag-close-icon"
          role="button"
          aria-label="关闭"
          onClick={handleClose}
        >
          {closeIcon ?? <Icon type="close" size={14} />}
        </span>
      )}
    </span>
  );
};

const MCheckableTag: React.FC<MCheckableTagProps> = ({
  children,
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  onClick,
  className = '',
  style
}) => {
  const [checked, setChecked] = useControllableState<boolean>({
    value: controlledChecked,
    defaultValue: defaultChecked,
    onChange
  });

  const handleClick = useCallback((event: React.MouseEvent<HTMLSpanElement>) => {
    onClick?.(event);
    setChecked(!checked);
  }, [checked, onClick, setChecked]);

  return (
    <span
      className={classNames(
        'zdy-mobile-tag',
        'zdy-mobile-tag-checkable',
        { 'zdy-mobile-tag-checkable--checked': checked },
        className
      )}
      style={style}
      role="checkbox"
      aria-checked={checked}
      onClick={handleClick}
    >
      {children}
    </span>
  );
};

MTag.CheckableTag = MCheckableTag;

export default MTag;
