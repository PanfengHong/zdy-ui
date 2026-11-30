import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock';
import { useEscapeKey } from '../../../hooks/useEscapeKey';
import type {
  MIntroButtonContext,
  MIntroPlacement,
  MIntroProps,
  MIntroStep
} from './types';

import './MIntro.less';

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface TooltipPos {
  top: number;
  left: number;
  placement: MIntroPlacement;
}

const GAP = 10;
const EDGE = 8;
const INITIAL_POS: TooltipPos = { top: 0, left: 0, placement: 'bottom' };

// 解析 target -> HTMLElement
const resolveTarget = (target: MIntroStep['target']): HTMLElement | null => {
  if (typeof target === 'string') {
    return document.querySelector<HTMLElement>(target);
  }
  if (typeof target === 'function') {
    return target();
  }
  return target;
};

const sameRect = (a: Rect | null, b: Rect): boolean =>
  Boolean(
    a &&
      Math.abs(a.top - b.top) < 0.5 &&
      Math.abs(a.left - b.left) < 0.5 &&
      Math.abs(a.width - b.width) < 0.5 &&
      Math.abs(a.height - b.height) < 0.5
  );

const samePos = (a: TooltipPos, b: TooltipPos): boolean =>
  Math.abs(a.top - b.top) < 0.5 &&
  Math.abs(a.left - b.left) < 0.5 &&
  a.placement === b.placement;

// 根据目标区域与容器尺寸计算气泡位置，越界时翻转并收回到容器内
const computeTooltipPosition = (
  rect: Rect,
  tooltipWidth: number,
  tooltipHeight: number,
  placement: MIntroPlacement,
  containerWidth: number,
  containerHeight: number
): TooltipPos => {
  const { top, left, width, height } = rect;
  const posMap: Record<MIntroPlacement, { top: number; left: number }> = {
    top: { top: top - tooltipHeight - GAP, left: left + width / 2 - tooltipWidth / 2 },
    topLeft: { top: top - tooltipHeight - GAP, left },
    topRight: { top: top - tooltipHeight - GAP, left: left + width - tooltipWidth },
    bottom: { top: top + height + GAP, left: left + width / 2 - tooltipWidth / 2 },
    bottomLeft: { top: top + height + GAP, left },
    bottomRight: { top: top + height + GAP, left: left + width - tooltipWidth },
    left: { top: top + height / 2 - tooltipHeight / 2, left: left - tooltipWidth - GAP },
    right: { top: top + height / 2 - tooltipHeight / 2, left: left + width + GAP },
  };

  let finalPlacement = placement;
  let pos = posMap[placement];

  if (placement.startsWith('top') && pos.top < EDGE) {
    finalPlacement = placement === 'top' ? 'bottom' : placement === 'topLeft' ? 'bottomLeft' : 'bottomRight';
  } else if (placement.startsWith('bottom') && pos.top + tooltipHeight > containerHeight - EDGE) {
    finalPlacement = placement === 'bottom' ? 'top' : placement === 'bottomLeft' ? 'topLeft' : 'topRight';
  } else if (placement === 'left' && pos.left < EDGE) {
    finalPlacement = 'right';
  } else if (placement === 'right' && pos.left + tooltipWidth > containerWidth - EDGE) {
    finalPlacement = 'left';
  }
  pos = posMap[finalPlacement];

  const maxLeft = Math.max(EDGE, containerWidth - tooltipWidth - EDGE);
  const maxTop = Math.max(EDGE, containerHeight - tooltipHeight - EDGE);
  return {
    top: Math.min(Math.max(pos.top, EDGE), maxTop),
    left: Math.min(Math.max(pos.left, EDGE), maxLeft),
    placement: finalPlacement,
  };
};

const MIntro = ({
  steps,
  defaultOpen = false,
  open: openProp,
  current: currentProp,
  defaultCurrent = 0,
  mask = true,
  maskClosable = false,
  showSteps = true,
  showSkip = true,
  allowKeyboard = true,
  inline = false,
  padding = 4,
  borderRadius = 8,
  scrollIntoView = true,
  highlightColor = '#1890ff',
  zIndex = 1100,
  onOpenChange,
  onCurrentChange,
  onChange,
  onClose,
  onDone,
  onSkip,
  onNext,
  onPrev,
  renderButtons,
  className = '',
  style,
}: MIntroProps) => {
  const isOpenControlled = openProp !== undefined;
  const isCurrentControlled = currentProp !== undefined;
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const [innerCurrent, setInnerCurrent] = useState(defaultCurrent);
  const isOpen = isOpenControlled ? Boolean(openProp) : innerOpen;
  const current = isCurrentControlled ? Number(currentProp) : innerCurrent;

  const total = steps.length;
  const step = steps[current];
  const isLast = current === total - 1;
  const isFirst = current === 0;

  const [highlightRect, setHighlightRect] = useState<Rect | null>(null);
  const [tooltipPos, setTooltipPos] = useState<TooltipPos>(INITIAL_POS);
  const [prevOpen, setPrevOpen] = useState(isOpen);

  // 开关切换时同步清理上一轮定位，避免重新打开时闪现旧位置
  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    setHighlightRect(null);
    setTooltipPos(INITIAL_POS);
  }

  const rootRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const targetElRef = useRef<HTMLElement | null>(null);

  const setOpenState = useCallback(
    (next: boolean) => {
      if (!isOpenControlled) setInnerOpen(next);
      onOpenChange?.(next);
    },
    [isOpenControlled, onOpenChange]
  );

  const setCurrentState = useCallback(
    (next: number) => {
      if (!isCurrentControlled) setInnerCurrent(next);
      onCurrentChange?.(next);
      onChange?.(next);
    },
    [isCurrentControlled, onCurrentChange, onChange]
  );

  const goNext = useCallback(() => {
    if (current >= total - 1) {
      setOpenState(false);
      onDone?.();
      return;
    }
    const next = current + 1;
    setCurrentState(next);
    onNext?.(next);
  }, [current, total, setOpenState, setCurrentState, onDone, onNext]);

  const goPrev = useCallback(() => {
    if (current <= 0) return;
    const next = current - 1;
    setCurrentState(next);
    onPrev?.(next);
  }, [current, setCurrentState, onPrev]);

  const goSkip = useCallback(() => {
    setOpenState(false);
    onSkip?.();
    onClose?.();
  }, [setOpenState, onSkip, onClose]);

  const goClose = useCallback(() => {
    setOpenState(false);
    onClose?.();
  }, [setOpenState, onClose]);

  const updatePosition = useCallback(() => {
    if (!isOpen) return;
    const root = rootRef.current;
    if (!root || !step) return;

    const targetEl = resolveTarget(step.target);
    if (!targetEl) {
      setOpenState(false);
      return;
    }
    targetElRef.current = targetEl;

    // inline 容器的内容可能被 zoom 缩放，用实际尺寸与布局尺寸的比值换算回 CSS 像素
    const rootBox = root.getBoundingClientRect();
    const targetBox = targetEl.getBoundingClientRect();
    const scaleX = root.offsetWidth ? rootBox.width / root.offsetWidth : 1;
    const scaleY = root.offsetHeight ? rootBox.height / root.offsetHeight : 1;
    const rect: Rect = {
      top: (targetBox.top - rootBox.top) / scaleY,
      left: (targetBox.left - rootBox.left) / scaleX,
      width: targetBox.width / scaleX,
      height: targetBox.height / scaleY,
    };

    const padded: Rect = {
      top: rect.top - padding,
      left: rect.left - padding,
      width: rect.width + padding * 2,
      height: rect.height + padding * 2,
    };
    setHighlightRect(prev => (sameRect(prev, padded) ? prev : padded));

    const tooltipWidth = tooltipRef.current?.offsetWidth || 280;
    const tooltipHeight = tooltipRef.current?.offsetHeight || 160;
    const pos = computeTooltipPosition(
      rect,
      tooltipWidth,
      tooltipHeight,
      step.placement || 'bottom',
      root.clientWidth,
      root.clientHeight
    );
    setTooltipPos(prev => (samePos(prev, pos) ? prev : pos));
  }, [isOpen, padding, setOpenState, step]);

  useLayoutEffect(() => {
    if (!isOpen || !step) return;
    const targetEl = resolveTarget(step.target);
    if (targetEl && scrollIntoView) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
    const frame = window.requestAnimationFrame(() => updatePosition());
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen, scrollIntoView, updatePosition, step]);

  useEffect(() => {
    if (!isOpen) return;
    const handleUpdate = () => updatePosition();
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('scroll', handleUpdate, true);
    return () => {
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('scroll', handleUpdate, true);
    };
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen || !allowKeyboard) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, allowKeyboard, goNext, goPrev]);

  useEscapeKey(isOpen && allowKeyboard, goClose);
  useBodyScrollLock(isOpen, inline);

  if (!isOpen || !step || total === 0) return null;

  const buttonContext: MIntroButtonContext = {
    current,
    total,
    next: goNext,
    prev: goPrev,
    skip: goSkip,
    done: goNext,
  };

  const buttons = renderButtons ? (
    renderButtons(buttonContext)
  ) : (
    <div className="zdy-mobile-intro-buttons">
      {showSkip && !isLast && (
        <button type="button" className="zdy-mobile-intro-btn zdy-mobile-intro-btn--text" onClick={goSkip}>
          跳过
        </button>
      )}
      <div className="zdy-mobile-intro-buttons-right">
        {!isFirst && !step.hidePrev && (
          <button type="button" className="zdy-mobile-intro-btn" onClick={goPrev}>
            {step.prevBtnText || '上一步'}
          </button>
        )}
        {!isLast && !step.hideNext && (
          <button
            type="button"
            className="zdy-mobile-intro-btn zdy-mobile-intro-btn--primary"
            onClick={goNext}
          >
            {step.nextBtnText || '下一步'}
          </button>
        )}
        {isLast && (
          <button
            type="button"
            className="zdy-mobile-intro-btn zdy-mobile-intro-btn--primary"
            onClick={goNext}
          >
            {step.doneBtnText || '完成'}
          </button>
        )}
      </div>
    </div>
  );

  const overlay = (
    <div
      ref={rootRef}
      className={classNames('zdy-mobile-intro-root', {
        'zdy-mobile-intro-root--inline': inline,
      })}
      style={{ zIndex }}
    >
      {mask && (
        <div
          className={classNames('zdy-mobile-intro-mask', {
            'zdy-mobile-intro-mask--closable': maskClosable,
          })}
          onClick={maskClosable ? goClose : undefined}
        />
      )}
      {highlightRect && (
        <div
          className={classNames('zdy-mobile-intro-highlight', {
            'zdy-mobile-intro-highlight--no-mask': !mask,
            'zdy-mobile-intro-highlight--clickable': step.allowClickTarget,
          })}
          style={{
            top: highlightRect.top,
            left: highlightRect.left,
            width: highlightRect.width,
            height: highlightRect.height,
            borderColor: highlightColor,
            borderRadius,
          }}
          onClick={
            step.allowClickTarget
              ? () => targetElRef.current?.click()
              : undefined
          }
        />
      )}
      <div
        ref={tooltipRef}
        className={classNames(
          'zdy-mobile-intro-tooltip',
          `zdy-mobile-intro-tooltip--${tooltipPos.placement}`,
          step.className,
          className
        )}
        style={{
          top: tooltipPos.top,
          left: tooltipPos.left,
          visibility: highlightRect ? 'visible' : 'hidden',
          zIndex: zIndex + 2,
          ...step.style,
          ...style,
        }}
        role="dialog"
        aria-modal="true"
        aria-label={typeof step.title === 'string' ? step.title : undefined}
      >
        <span className="zdy-mobile-intro-tooltip-arrow" aria-hidden="true" />
        <div className="zdy-mobile-intro-tooltip-inner">
          {showSteps && (
            <div className="zdy-mobile-intro-tooltip-steps">
              {current + 1} / {total}
            </div>
          )}
          {step.title && <div className="zdy-mobile-intro-tooltip-title">{step.title}</div>}
          {step.content && <div className="zdy-mobile-intro-tooltip-content">{step.content}</div>}
          {buttons}
        </div>
      </div>
    </div>
  );

  return inline ? overlay : createPortal(overlay, document.body);
};

export default MIntro;
