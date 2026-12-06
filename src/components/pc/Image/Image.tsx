import { createRef, forwardRef, useImperativeHandle } from 'react';
import classNames from 'classnames';

import { closeStaticPreview, showStaticPreview, useImage } from '../../shared/Image';
import type { ImageHandle } from '../../shared/Image';
import ImageViewer from '../../internal/FileViewer/viewers/ImageViewer';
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
    previewSources,
    previewIndex,
    closePreview,
    show,
    goTo,
    handleClick,
    handleLoad,
    handleError
  } = useImage({
    src,
    preview,
    previewSrcList,
    onPreviewClose,
    onClick,
    onLoad,
    onError,
    keyboardNavigation: false,
  });

  useImperativeHandle(ref, () => ({ show, close: closePreview }), [show, closePreview]);

  const viewerSources = previewSources.length > 0 ? previewSources : previewSrc ? [previewSrc] : [];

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

      {previewVisible && viewerSources.length > 0 && (
        <ImageViewer
          sources={viewerSources}
          index={previewIndex}
          alt={alt}
          onIndexChange={goTo}
          onClose={closePreview}
        />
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
