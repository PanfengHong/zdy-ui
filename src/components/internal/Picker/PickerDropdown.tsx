import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode, RefObject } from 'react';
import ReactDOM from 'react-dom';
import classNames from 'classnames';

export interface PickerDropdownProps {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  /** 预计面板高度，用于上下翻转判断。 */
  panelHeight: number;
  /** 面板最小宽度，仅在存在侧栏等附加区域时生效。 */
  minWidth?: number;
  /** 面板在触发器之外额外增加的宽度（如快捷选项侧栏）。 */
  extraWidth?: number;
  className?: string;
  children: ReactNode;
}

const initialStyle: CSSProperties = { position: 'absolute', top: 0, left: 0 };

/**
 * 日期 / 时间选择器共用的下拉层：
 * portal、定位、窗口 resize 跟随、点击外部关闭。
 */
const PickerDropdown = ({
  open,
  anchorRef,
  onClose,
  panelHeight,
  minWidth = 0,
  extraWidth = 0,
  className,
  children,
}: PickerDropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [dropdownStyle, setDropdownStyle] = useState<CSSProperties>(initialStyle);

  const updatePosition = useCallback(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;

    const rect = anchor.getBoundingClientRect();
    const width = extraWidth > 0 ? Math.max(rect.width, minWidth) + extraWidth : rect.width;

    let top = rect.bottom + 4;
    let left = rect.left;
    if (top + panelHeight > window.innerHeight) {
      top = rect.top - panelHeight - 4;
    }
    if (left + width > window.innerWidth) {
      left = window.innerWidth - width;
    }

    setDropdownStyle({
      position: 'absolute',
      top: top + window.scrollY,
      left: left + window.scrollX,
      width,
    });
  }, [anchorRef, panelHeight, minWidth, extraWidth]);

  // 打开时在绘制前完成定位，避免下拉层先以静态位置渲染造成闪烁
  useLayoutEffect(() => {
    if (!open) return undefined;
    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return undefined;

    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (anchorRef.current?.contains(target)) return;
      if (dropdownRef.current?.contains(target)) return;
      onClose();
    };

    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [open, anchorRef, onClose]);

  if (!open || typeof window === 'undefined') return null;

  return ReactDOM.createPortal(
    <div ref={dropdownRef} className={classNames('zdy-picker-dropdown', className)} style={dropdownStyle}>
      {children}
    </div>,
    document.body
  );
};

export default PickerDropdown;
