import { createRef, forwardRef, useImperativeHandle } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';

import { closeStaticPreview, showStaticPreview, useImage } from '../../shared/Image';
import type { ImageHandle } from '../../shared/Image';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import type { ImageProps } from './types';
import './Image.less';

type ImageComponent = ForwardRefExoticComponent<ImageProps & RefAttributes<ImageHandle>> & {
  show: (source: string | string[], index?: number) => void;
  close: () => void;
};

const ImageBase = forwardRef<ImageHandle, ImageProps>(({
  src,
  alt = '',
  width,
  height,
  fit = 'cover',
  lazy = false,
  preview = false,
  previewSrcList,
  placeholder,
  fallback,
  className = '',
  style,
  onClick,
  onLoad,
  onError,
  onPreviewClose
}, ref) => {
  const {
    imgRef,
    status,
    showError,
    showPlaceholder,
    previewVisible,
    previewSrc,
    previewIndex,
    previewCount,
    canPreviewGroup,
    closePreview,
    show,
    switchPreview,
    handleClick,
    handleLoad,
    handleError
  } = useImage({ src, preview, previewSrcList, onPreviewClose, onClick, onLoad, onError });

  useImperativeHandle(ref, () => ({ show, close: closePreview }), [show, closePreview]);

  return (
    <>
      <div
        className={classNames(
          'zdy-image',
          `zdy-image--${status}`,
          { 'zdy-image--preview': preview && status === 'loaded' },
          className
        )}
        style={{ width, height, ...style }}
        onClick={handleClick}
      >
        {src && (
          <img
            ref={imgRef}
            className="zdy-image-img"
            src={src}
            alt={alt}
            loading={lazy ? 'lazy' : 'eager'}
            style={{ objectFit: fit }}
            onLoad={handleLoad}
            onError={handleError}
          />
        )}
        {showPlaceholder && (
          <span className="zdy-image-placeholder">{placeholder ?? '加载中'}</span>
        )}
        {showError && (
          <span className="zdy-image-error">{fallback ?? '加载失败'}</span>
        )}
      </div>

      {previewVisible &&
        createPortal(
          <div className="zdy-image-preview" onClick={closePreview}>
            <img
              key={`${previewIndex}-${previewSrc}`}
              className="zdy-image-preview-img"
              src={previewSrc}
              alt={alt}
              onClick={event => event.stopPropagation()}
            />
            {canPreviewGroup && (
              <>
                <button
                  type="button"
                  className="zdy-image-preview-nav zdy-image-preview-nav--prev"
                  aria-label="上一张"
                  disabled={previewIndex === 0}
                  onClick={event => {
                    event.stopPropagation();
                    switchPreview(-1);
                  }}
                >
                  ‹
                </button>
                <span
                  className="zdy-image-preview-counter"
                  onClick={event => event.stopPropagation()}
                >
                  {previewIndex + 1} / {previewCount}
                </span>
                <button
                  type="button"
                  className="zdy-image-preview-nav zdy-image-preview-nav--next"
                  aria-label="下一张"
                  disabled={previewIndex === previewCount - 1}
                  onClick={event => {
                    event.stopPropagation();
                    switchPreview(1);
                  }}
                >
                  ›
                </button>
              </>
            )}
            <button
              type="button"
              className="zdy-image-preview-close"
              aria-label="关闭预览"
              onClick={closePreview}
            >
              ×
            </button>
          </div>,
          document.body
        )}
    </>
  );
});

const Image = ImageBase as ImageComponent;

Image.displayName = 'Image';

Image.show = (source, index = 0) => {
  if (typeof document === 'undefined') return;
  const ref = createRef<ImageHandle>();
  showStaticPreview(onClose => <ImageBase ref={ref} onPreviewClose={onClose} preview />);
  ref.current?.show(source, index);
};

Image.close = closeStaticPreview;

export default Image;
