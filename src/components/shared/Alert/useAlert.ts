/**
 * Alert / MAlert 共享逻辑。
 * ALERT_ICON_COLOR 统一四种状态色值；useAlertDismiss 统一显隐状态与关闭回调。
 * 图标与 DOM 渲染差异仍由 PC / 移动端组件各自实现。
 */
import { useState } from 'react';
import type { AlertType } from '../../../types';

// 四种语义状态对应的图标颜色，避免两端重复维护色值。
export const ALERT_ICON_COLOR: Record<AlertType, string> = {
  success: '#52c41a',
  info: '#3370ff',
  warning: '#faad14',
  error: '#f5222d'
};

export function useAlertDismiss(onClose?: () => void) {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    // 先隐藏自身，再通知外部，便于受控父组件同步状态。
    setIsVisible(false);
    onClose?.();
  };

  return { isVisible, handleClose };
}
