// Tooltip / Popover 等浮层组件共享的定位计算。
export type PopupPlacement =
  | 'top'
  | 'topLeft'
  | 'topRight'
  | 'bottom'
  | 'bottomLeft'
  | 'bottomRight'
  | 'left'
  | 'leftTop'
  | 'leftBottom'
  | 'right'
  | 'rightTop'
  | 'rightBottom';

export interface PopupPosition {
  top: number;
  left: number;
}

export interface PopupPlacementInfo {
  placement: PopupPlacement;
  position: PopupPosition;
  /** 箭头中心相对气泡左边缘的偏移（top / bottom 系列使用），单位 px；null 表示该轴不参与箭头对齐 */
  arrowX: number | null;
  /** 箭头中心相对气泡上边缘的偏移（left / right 系列使用），单位 px；null 表示该轴不参与箭头对齐 */
  arrowY: number | null;
}

// 触发器与气泡的间距
const GAP = 8;

// 箭头中心距气泡边缘的最小距离，避免箭头压到圆角（半对角线 8.5px + 圆角 4px，取 14px 留余量）
const ARROW_MIN_INSET = 14;

// 计算气泡位置：基于触发器 rect 与气泡尺寸
export const computePopupPlacement = (
  triggerRect: DOMRect,
  popWidth: number,
  popHeight: number,
  placement: PopupPlacement,
  container: HTMLElement
): PopupPlacementInfo => {
  const containerRect = container.getBoundingClientRect();
  // 相对容器的坐标
  const tx = triggerRect.left - containerRect.left;
  const ty = triggerRect.top - containerRect.top;
  const tw = triggerRect.width;
  const th = triggerRect.height;

  // 容器滚动量
  const scrollX = container.scrollLeft;
  const scrollY = container.scrollTop;

  // 候选位置
  const candidates: Record<PopupPlacement, PopupPosition> = {
    top: { top: ty - popHeight - GAP, left: tx + tw / 2 - popWidth / 2 },
    topLeft: { top: ty - popHeight - GAP, left: tx },
    topRight: { top: ty - popHeight - GAP, left: tx + tw - popWidth },
    bottom: { top: ty + th + GAP, left: tx + tw / 2 - popWidth / 2 },
    bottomLeft: { top: ty + th + GAP, left: tx },
    bottomRight: { top: ty + th + GAP, left: tx + tw - popWidth },
    left: { top: ty + th / 2 - popHeight / 2, left: tx - popWidth - GAP },
    leftTop: { top: ty, left: tx - popWidth - GAP },
    leftBottom: { top: ty + th - popHeight, left: tx - popWidth - GAP },
    right: { top: ty + th / 2 - popHeight / 2, left: tx + tw + GAP },
    rightTop: { top: ty, left: tx + tw + GAP },
    rightBottom: { top: ty + th - popHeight, left: tx + tw + GAP },
  };

  // 对应的回退方向（当超出视口时翻转）
  const flipMap: Record<PopupPlacement, PopupPlacement> = {
    top: 'bottom',
    topLeft: 'bottomLeft',
    topRight: 'bottomRight',
    bottom: 'top',
    bottomLeft: 'topLeft',
    bottomRight: 'topRight',
    left: 'right',
    leftTop: 'rightTop',
    leftBottom: 'rightBottom',
    right: 'left',
    rightTop: 'leftTop',
    rightBottom: 'leftBottom',
  };

  let finalPlacement = placement;
  let pos = candidates[placement];

  // 边界检测（基于 viewport）
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const absTop = triggerRect.top + (pos.top - ty); // 转回 viewport 坐标
  const absLeft = triggerRect.left + (pos.left - tx);

  const overflowTop = absTop < 8;
  const overflowBottom = absTop + popHeight > viewportHeight - 8;
  const overflowLeft = absLeft < 8;
  const overflowRight = absLeft + popWidth > viewportWidth - 8;

  if ((placement.startsWith('top') && overflowTop) || (placement.startsWith('bottom') && overflowBottom)) {
    finalPlacement = flipMap[placement];
    pos = candidates[finalPlacement];
  } else if ((placement.startsWith('left') && overflowLeft) || (placement.startsWith('right') && overflowRight)) {
    finalPlacement = flipMap[placement];
    pos = candidates[finalPlacement];
  }

  // 水平溢出修正
  const newAbsLeft = triggerRect.left + (pos.left - tx);
  if (newAbsLeft < 8) {
    pos.left = pos.left + (8 - newAbsLeft);
  } else if (newAbsLeft + popWidth > viewportWidth - 8) {
    pos.left = pos.left - (newAbsLeft + popWidth - (viewportWidth - 8));
  }

  // ---------- 箭头对齐 ----------
  // 气泡用 left / top 定位的是边框盒，换算成视口坐标后，
  // 用「触发器中心 - 气泡左上角」得到箭头中心应当在气泡内的位置，
  // 这样即使气泡被视口边界钳制过（上面的溢出修正），箭头依然对准触发器。
  const popupViewportLeft = containerRect.left + pos.left;
  const popupViewportTop = containerRect.top + pos.top;

  const clampOffset = (value: number, size: number) =>
    Math.min(
      Math.max(value, ARROW_MIN_INSET),
      Math.max(ARROW_MIN_INSET, size - ARROW_MIN_INSET)
    );

  const isVerticalPlacement =
    finalPlacement.startsWith('top') || finalPlacement.startsWith('bottom');

  // 带 Left / Right / Top / Bottom 的对齐变体，箭头贴近对应的触发器边缘；
  // 无修饰的 top / bottom / left / right 仍然对准触发器中心。
  const ARROW_ALIGN_OFFSET = 16;

  let arrowXTarget = triggerRect.left + tw / 2;
  if (finalPlacement.endsWith('Left')) {
    arrowXTarget = triggerRect.left + ARROW_ALIGN_OFFSET;
  } else if (finalPlacement.endsWith('Right')) {
    arrowXTarget = triggerRect.left + tw - ARROW_ALIGN_OFFSET;
  }

  let arrowYTarget = triggerRect.top + th / 2;
  if (finalPlacement.endsWith('Top')) {
    arrowYTarget = triggerRect.top + ARROW_ALIGN_OFFSET;
  } else if (finalPlacement.endsWith('Bottom')) {
    arrowYTarget = triggerRect.top + th - ARROW_ALIGN_OFFSET;
  }

  const arrowX = isVerticalPlacement
    ? clampOffset(arrowXTarget - popupViewportLeft, popWidth)
    : null;
  const arrowY = isVerticalPlacement
    ? null
    : clampOffset(arrowYTarget - popupViewportTop, popHeight);

  return {
    placement: finalPlacement,
    position: { top: pos.top + scrollY, left: pos.left + scrollX },
    arrowX,
    arrowY,
  };
};
