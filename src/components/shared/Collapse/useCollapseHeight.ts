/**
 * Collapse 组件族共享高度动画 hook。
 * 展开时测量 scrollHeight 做过渡，结束后改为 auto 以适应内容变化；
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
  const [prevActive, setPrevActive] = useState(isActive);
  if (isActive !== prevActive) {
    setPrevActive(isActive);
    if (isActive) setHidden(false);
  }

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    if (isActive) {
      setContentHeight(el.scrollHeight);
      const timer = window.setTimeout(() => setContentHeight(undefined), duration);
      return () => window.clearTimeout(timer);
    }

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
  }, [duration, isActive]);

  return { contentRef, contentHeight, hidden };
}
