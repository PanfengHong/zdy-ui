import { createRef, forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import Icon from '../../shared/Icon/Icon';
import { closeStaticPreview, showStaticPreview, useImage } from '../../shared/Image';
import type { ImageHandle } from '../../shared/Image';
import { useDragClickGuard, usePointerDrag } from '../../../hooks';
import type {
  CSSProperties,
  ForwardRefExoticComponent,
  MouseEventHandler,
  ReactEventHandler,
  ReactNode,
  RefAttributes
} from 'react';

import './MImage.less';

// 拖拽时当前图与相邻图之间的间距，吸附距离需同步加上该值。
const IMAGE_PREVIEW_SLIDE_GAP = 16;

export type MImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';

export interface MImageProps {
  src?: string;
  alt?: string;
  // 容器宽高，数字按 px 处理
  width?: number | string;
  height?: number | string;
  // 图片填充模式，对应 object-fit
  fit?: MImageFit;
  // 圆角，数字按 px 处理
  radius?: number | string;
  // 懒加载
  lazy?: boolean;
  // 点击预览大图
  preview?: boolean;
  // 预览大图组，开启后预览层支持左右切换
  previewSrcList?: string[];
  // 预览层内联渲染，铺满最近定位父级（手机预览场景）
  inline?: boolean;
  placeholder?: ReactNode;
  fallback?: ReactNode;
  onClick?: MouseEventHandler<HTMLDivElement>;
  onLoad?: ReactEventHandler<HTMLImageElement>;
  onError?: ReactEventHandler<HTMLImageElement>;
  // 预览关闭回调，静态调用模式用于卸载临时挂载点
  onPreviewClose?: () => void;
  className?: string;
  style?: CSSProperties;
}

export type MImageHandle = ImageHandle;

type MImageComponent = ForwardRefExoticComponent<MImageProps & RefAttributes<MImageHandle>> & {
  show: (source: string | string[], index?: number) => void;
  close: () => void;
};

const MImageBase = forwardRef<MImageHandle, MImageProps>(({
  src,
  alt = '',
  width,
  height,
  fit = 'cover',
  radius,
  lazy = false,
  preview = false,
  previewSrcList,
  inline = false,
  placeholder,
  fallback,
  onClick,
  onLoad,
  onError,
  onPreviewClose,
  className = '',
  style
}, ref) => {
  const {
    imgRef,
    status,
    showError,
    showPlaceholder,
    previewVisible,
    previewSrc,
    previewSources,
    previewIndex,
    previewCount,
    canPreviewGroup,
    closePreview,
    show,
    switchPreview,
    goTo,
    handleClick,
    handleLoad,
    handleError
  } = useImage({ src, preview, previewSrcList, inline, onPreviewClose, onClick, onLoad, onError });

  useImperativeHandle(ref, () => ({ show, close: closePreview }), [show, closePreview]);

  const [dragOffset, setDragOffset] = useState(0);
  const [settling, setSettling] = useState(false);
  const [instant, setInstant] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const settleTimerRef = useRef<number | null>(null);
  const dragGuard = useDragClickGuard();
  const clampPreviewIndex = (index: number) =>
    previewCount === 0 ? 0 : Math.min(Math.max(index, 0), previewCount - 1);

  useEffect(
    () => () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
    },
    []
  );

  const { dragging, onPointerDown } = usePointerDrag({
    enabled: previewVisible && canPreviewGroup,
    axis: 'x',
    minDistance: 16,
    onStart: () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      setSettling(false);
      dragGuard.reset();
    },
    onMove: state => {
      if (state.moved) dragGuard.markDragged();
      const step = state.dx < 0 ? 1 : -1;
      // 边界方向没有相邻图片，不产生跟手位移。
      if (clampPreviewIndex(previewIndex + step) === previewIndex) {
        setDragOffset(0);
        return;
      }
      const maxOffset = (trackRef.current?.clientWidth ?? 0) + IMAGE_PREVIEW_SLIDE_GAP;
      const nextOffset = state.dx * 0.6;
      setDragOffset(Math.max(-maxOffset, Math.min(maxOffset, nextOffset)));
    },
    onEnd: state => {
      const width = trackRef.current?.clientWidth ?? 0;
      const step = state.dx < 0 ? 1 : -1;
      const targetIndex = clampPreviewIndex(previewIndex + step);
      if (
        state.axis !== 'x' ||
        !state.moved ||
        Math.abs(state.dx) < 40 ||
        width === 0 ||
        targetIndex === previewIndex
      ) {
        setDragOffset(0);
        return;
      }

      const targetOffset = width + IMAGE_PREVIEW_SLIDE_GAP;
      setSettling(true);
      setDragOffset(step === 1 ? -targetOffset : targetOffset);
      settleTimerRef.current = window.setTimeout(() => {
        setInstant(true);
        goTo(targetIndex);
        setDragOffset(0);
        setSettling(false);
        settleTimerRef.current = null;
        requestAnimationFrame(() => setInstant(false));
      }, 240);
    },
    onCancel: () => {
      setDragOffset(0);
      setSettling(false);
    }
  });

  // 拖拽时把相邻图片放进同一条轨道，实现当前图滑出、相邻图滑入。
  const rawDragStep = dragOffset < 0 ? 1 : dragOffset > 0 ? -1 : 0;
  const adjacentIndex = clampPreviewIndex(previewIndex + rawDragStep);
  const dragStep = adjacentIndex === previewIndex ? 0 : rawDragStep;
  const slideSources =
    dragStep === 1
      ? [previewSrc, previewSources[adjacentIndex] ?? previewSrc]
      : dragStep === -1
        ? [previewSources[adjacentIndex] ?? previewSrc, previewSrc]
        : [previewSrc];

  const previewOverlay = (
    <div
      className={classNames('zdy-mobile-image-preview', {
        'zdy-mobile-image-preview--inline': inline
      })}
      onPointerDown={onPointerDown}
      onClickCapture={dragGuard.onClickCapture}
      onClick={closePreview}
      data-swiping={dragging || settling ? 'true' : undefined}
    >
      <div
        ref={trackRef}
        className="zdy-mobile-image-preview-track"
        style={{
          gap: IMAGE_PREVIEW_SLIDE_GAP,
          transform: `translateX(${dragOffset}px)`,
          transition: dragging || instant ? 'none' : 'transform 0.24s ease'
        }}
      >
        {slideSources.map((item, index) => (
          <div
            className="zdy-mobile-image-preview-slide"
            key={`${previewIndex}-${dragStep}-${index}-${item}`}
          >
            <img
              className="zdy-mobile-image-preview-img"
              src={item}
              alt={alt}
              draggable={false}
              onClick={event => event.stopPropagation()}
            />
          </div>
        ))}
      </div>
      {canPreviewGroup && (
        <>
          <button
            type="button"
            className="zdy-mobile-image-preview-nav zdy-mobile-image-preview-nav--prev"
            aria-label="上一张"
            disabled={previewIndex === 0}
            onPointerDown={event => event.stopPropagation()}
            onClick={event => {
              event.stopPropagation();
              switchPreview(-1);
            }}
          >
            <Icon type="chevron-left" size={20} />
          </button>
          <span
            className="zdy-mobile-image-preview-counter"
            onPointerDown={event => event.stopPropagation()}
            onClick={event => event.stopPropagation()}
          >
            {previewIndex + 1} / {previewCount}
          </span>
          <button
            type="button"
            className="zdy-mobile-image-preview-nav zdy-mobile-image-preview-nav--next"
            aria-label="下一张"
            disabled={previewIndex === previewCount - 1}
            onPointerDown={event => event.stopPropagation()}
            onClick={event => {
              event.stopPropagation();
              switchPreview(1);
            }}
          >
            <Icon type="chevron-right" size={20} />
          </button>
        </>
      )}
      <button
        type="button"
        className="zdy-mobile-image-preview-close"
        aria-label="关闭预览"
        onPointerDown={event => event.stopPropagation()}
        onClick={closePreview}
      >
        <Icon type="close" size={18} />
      </button>
    </div>
  );

  return (
    <>
      <div
        className={classNames(
          'zdy-mobile-image',
          `zdy-mobile-image--${status}`,
          { 'zdy-mobile-image--preview': preview && status === 'loaded' },
          className
        )}
        style={{ width, height, borderRadius: radius, ...style }}
        onClick={handleClick}
      >
        {src && (
          <img
            ref={imgRef}
            className="zdy-mobile-image-img"
            src={src}
            alt={alt}
            loading={lazy ? 'lazy' : 'eager'}
            style={{ objectFit: fit }}
            onLoad={handleLoad}
            onError={handleError}
          />
        )}
        {showPlaceholder && (
          <span className="zdy-mobile-image-placeholder">{placeholder ?? '加载中'}</span>
        )}
        {showError && (
          <span className="zdy-mobile-image-error">{fallback ?? '加载失败'}</span>
        )}
      </div>

      {previewVisible && (inline ? previewOverlay : createPortal(previewOverlay, document.body))}
    </>
  );
});

const MImage = MImageBase as MImageComponent;

MImage.displayName = 'MImage';

MImage.show = (source, index = 0) => {
  if (typeof document === 'undefined') return;
  const ref = createRef<MImageHandle>();
  showStaticPreview(onClose => <MImageBase ref={ref} onPreviewClose={onClose} preview />);
  ref.current?.show(source, index);
};

MImage.close = closeStaticPreview;

export default MImage;
