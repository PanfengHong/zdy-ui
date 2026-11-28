/**
 * 页面滚动锁定 hook。
 * active 为 true 时把 body.overflow 设为 hidden，禁用或卸载时恢复。
 * 模块级 lockCount 支持多个弹层嵌套：只有第一层会保存/修改样式，最后一层退出时才恢复。
 */
import { useEffect } from 'react';

// 当前生效的锁定层数，避免嵌套弹层提前恢复滚动。
let lockCount = 0;
// 首次锁定前的 body.overflow，最后一次解锁时原样恢复。
let previousOverflow = '';

export function useBodyScrollLock(active: boolean, disabled = false) {
  useEffect(() => {
    // disabled 用于 inline 弹层等无需锁滚动的场景；SSR 下也没有 document。
    if (!active || disabled || typeof document === 'undefined') return;

    // 只有第一个锁定的组件需要保存原值并设置 hidden。
    if (lockCount === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    // 每个激活的组件都增加计数，表示自己持有一层锁。
    lockCount += 1;

    return () => {
      // 组件失活或卸载时释放自己持有的那层锁。
      lockCount -= 1;
      // 仅最后一层解锁时恢复原始 overflow，避免影响其他弹层。
      if (lockCount === 0) {
        document.body.style.overflow = previousOverflow;
      }
    };
  }, [active, disabled]);
}
