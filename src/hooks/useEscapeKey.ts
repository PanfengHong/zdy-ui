/**
 * 全局 ESC 键监听 hook。
 * enabled 为 true 时监听 document 的 keydown，按下 Escape 后调用 onEscape。
 * onEscape 存入 useLatest，回调变化不会导致监听器反复解绑/重绑。
 */
import { useEffect } from 'react';
import { useLatest } from './useLatest';

export function useEscapeKey(enabled: boolean, onEscape: () => void) {
  // 用 ref 保存最新回调，避免事件监听闭包拿到旧函数。
  const onEscapeRef = useLatest(onEscape);

  useEffect(() => {
    // SSR 环境没有 document；未启用时也无需监听。
    if (!enabled || typeof document === 'undefined') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // 只在 Escape 时触发，关闭行为由调用方决定。
      if (event.key === 'Escape') {
        onEscapeRef.current();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [enabled, onEscapeRef]);
}
