/**
 * Collapse 组件族共享高度动画 hook。
 * 展开时取消隐藏后再测量 scrollHeight 做过渡，结束后改为 auto 以适应内容变化；
 * 收起时先固定当前高度，再双帧置 0 触发过渡，
 * 过渡结束后才标记 hidden，避免 display:none 过早打断动画。
 */
import { useEffect, useRef, useState } from 'react';

export function useCollapseHeight(isActive: boolean, duration = 300) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number | undefined>(
    isActive ? undefined : 0
  );
  const [hidden, setHidden] = useState(!isActive);

  // 展开时先取消 display:none，保证随后能正确测量内容高度
  useEffect(() => {
    if (isActive && hidden) {
      setHidden(false);
    }
  }, [isActive, hidden]);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    if (isActive) {
      // 内容仍处于隐藏状态，等待显示后再测量
      if (hidden) return;

      setContentHeight(el.scrollHeight);
      const timer = window.setTimeout(() => setContentHeight(undefined), duration);
      return () => window.clearTimeout(timer);
    }

    // 收起：已隐藏则无需处理
    if (hidden) return;

    setContentHeight(el.scrollHeight);
    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => setContentHeight(0));
    });
    const hideTimer = window.setTimeout(() => setHidden(true), duration + 40);

    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
      window.clearTimeout(hideTimer);
    };
  }, [duration, isActive, hidden]);

  return { contentRef, contentHeight, hidden };
}
