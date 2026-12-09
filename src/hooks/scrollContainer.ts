/**
 * 滚动容器工具。
 * 下拉刷新、上拉加载都需要知道当前组件实际跟随哪个滚动容器，
 * 这里统一向上查找 overflow-y 可滚动的祖先，找不到时回退到 window。
 */
export type ScrollContainer = HTMLElement | Window;

/** 向上查找可滚动祖先，未找到时使用 window。 */
export const getScrollContainer = (el: HTMLElement | null): ScrollContainer => {
  let node = el?.parentElement ?? null;
  while (node) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') {
      return node;
    }
    node = node.parentElement;
  }
  return window;
};

/** 当前滚动容器的 scrollTop。 */
export const getScrollTop = (container: ScrollContainer): number =>
  container === window ? window.scrollY : (container as HTMLElement).scrollTop;

/** 距离滚动容器底部的剩余距离。 */
export const getDistanceToBottom = (container: ScrollContainer): number => {
  if (container === window) {
    return (
      document.documentElement.scrollHeight -
      window.innerHeight -
      window.scrollY
    );
  }
  const el = container as HTMLElement;
  return el.scrollHeight - el.clientHeight - el.scrollTop;
};
