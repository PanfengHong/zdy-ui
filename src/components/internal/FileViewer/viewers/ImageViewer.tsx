import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useBodyScrollLock, useEscapeKey } from '../../../../hooks';
import ImageCanvas from './ImageCanvas';
import Icon from '../../../shared/Icon/Icon';

export interface ImageViewerProps {
  sources: string[];
  index?: number;
  alt?: string;
  onIndexChange?: (index: number) => void;
  onClose: () => void;
}

const ImageViewer = ({ sources, index = 0, alt = '', onIndexChange, onClose }: ImageViewerProps) => {
  const count = sources.length;
  const safeIndex = count === 0 ? 0 : Math.min(Math.max(index, 0), count - 1);
  const src = sources[safeIndex];
  const canSwitch = count > 1;

  useEscapeKey(count > 0, onClose);
  useBodyScrollLock(count > 0);

  useEffect(() => {
    if (!canSwitch) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && safeIndex > 0) {
        onIndexChange?.(safeIndex - 1);
      }
      if (event.key === 'ArrowRight' && safeIndex < count - 1) {
        onIndexChange?.(safeIndex + 1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [canSwitch, safeIndex, count, onIndexChange]);

  if (!src) return null;

  return createPortal(
    <div className="zdy-image-preview">
      <ImageCanvas key={src} src={src} alt={alt} onClose={onClose} />

      {canSwitch && (
        <>
          <button
            type="button"
            className="zdy-image-preview-nav zdy-image-preview-nav--prev"
            aria-label="上一张"
            disabled={safeIndex === 0}
            onClick={() => onIndexChange?.(safeIndex - 1)}
          >
            <Icon type="chevron-left" />
          </button>
          <span className="zdy-image-preview-counter" onClick={(event) => event.stopPropagation()}>
            {safeIndex + 1} / {count}
          </span>
          <button
            type="button"
            className="zdy-image-preview-nav zdy-image-preview-nav--next"
            aria-label="下一张"
            disabled={safeIndex === count - 1}
            onClick={() => onIndexChange?.(safeIndex + 1)}
          >
            <Icon type="chevron-right" />
          </button>
        </>
      )}

      <button
        type="button"
        className="zdy-image-preview-close"
        aria-label="关闭预览"
        title="关闭"
        onClick={onClose}
      >
        <Icon type="close" />
      </button>
    </div>,
    document.body
  );
};

export default ImageViewer;
