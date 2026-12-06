/**
 * Image / MImage 共享逻辑。
 * 统一加载状态、失败与占位的互斥判断、预览显隐、命令式显示、ESC / 方向键切换与滚动锁；
 * 平台差异（圆角、inline、关闭按钮、DOM 结构与样式）仍由 PC / 移动端组件各自实现。
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { MouseEventHandler, ReactEventHandler } from 'react';
import { useBodyScrollLock, useEscapeKey } from '../../../hooks';

export type ImageStatus = 'loading' | 'loaded' | 'error';

export interface ImageHandle {
  // 显示单图或图片数组；数组可通过 index 指定起始位置。
  show: (source: string | string[], index?: number) => void;
  // 关闭预览。
  close: () => void;
}

export interface UseImageOptions {
  src?: string;
  preview?: boolean;
  previewSrcList?: string[];
  inline?: boolean;
  // 是否由 useImage 处理左右方向键切换；预览层已统一接管键盘时可关闭。
  keyboardNavigation?: boolean;
  // 预览关闭时通知外部，静态调用模式用它清理临时挂载点。
  onPreviewClose?: () => void;
  onClick?: MouseEventHandler<HTMLDivElement>;
  onLoad?: ReactEventHandler<HTMLImageElement>;
  onError?: ReactEventHandler<HTMLImageElement>;
}

interface ImageStatusInfo {
  src?: string;
  status: ImageStatus;
}

export function useImage({
  src,
  preview = false,
  previewSrcList,
  inline = false,
  keyboardNavigation = true,
  onPreviewClose,
  onClick,
  onLoad,
  onError
}: UseImageOptions) {
  const imgRef = useRef<HTMLImageElement>(null);
  // 状态与对应地址一起保存，src 变化时直接派生为 loading，避免 effect 内同步 setState。
  const [statusInfo, setStatusInfo] = useState<ImageStatusInfo>({ src, status: 'loading' });
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  // 命令式显示使用的临时图片组，关闭后回落到属性配置。
  const [overrideSources, setOverrideSources] = useState<string[] | null>(null);

  const previewSources = useMemo(
    () => overrideSources ?? previewSrcList ?? [],
    [overrideSources, previewSrcList]
  );
  const previewCount = previewSources.length;
  const canPreviewGroup = previewCount > 1;
  const safePreviewIndex = previewCount === 0 ? 0 : Math.min(previewIndex, previewCount - 1);

  const status: ImageStatus = statusInfo.src === src ? statusInfo.status : 'loading';

  // ref 回调会在 src 变化时重新执行，可处理缓存图片不会再次触发 load 的情况。
  const attachImg = useCallback(
    (node: HTMLImageElement | null) => {
      imgRef.current = node;
      if (!node?.complete) return;

      const nodeSrc = node.getAttribute('src') ?? undefined;
      if (nodeSrc !== src) return;

      setStatusInfo({
        src: nodeSrc,
        status: node.naturalWidth > 0 ? 'loaded' : 'error'
      });
    },
    [src]
  );

  const closePreview = useCallback(() => {
    setPreviewVisible(false);
    setOverrideSources(null);
    onPreviewClose?.();
  }, [onPreviewClose]);

  useEscapeKey(previewVisible, closePreview);
  useBodyScrollLock(previewVisible, inline);

  const openPreview = useCallback(() => {
    if (!preview) return;
    setOverrideSources(null);
    const sources = previewSrcList ?? [];
    if (sources.length > 0) {
      const index = sources.indexOf(src ?? '');
      setPreviewIndex(index >= 0 ? index : 0);
    }
    setPreviewVisible(true);
  }, [preview, previewSrcList, src]);

  const show = useCallback((source: string | string[], index = 0) => {
    const sources = Array.isArray(source) ? source : [source];
    if (sources.length === 0) return;

    const safeIndex = Math.min(Math.max(index, 0), sources.length - 1);
    setOverrideSources(sources);
    setPreviewIndex(safeIndex);
    setPreviewVisible(true);
  }, []);

  const switchPreview = useCallback(
    (step: -1 | 1) => {
      if (previewCount < 2) return;
      const nextIndex = Math.min(Math.max(safePreviewIndex + step, 0), previewCount - 1);
      if (nextIndex !== safePreviewIndex) {
        setPreviewIndex(nextIndex);
      }
    },
    [previewCount, safePreviewIndex]
  );

  const goTo = useCallback(
    (index: number) => {
      if (previewCount === 0) return;
      setPreviewIndex(Math.min(Math.max(index, 0), previewCount - 1));
    },
    [previewCount]
  );

  // 预览组支持键盘左右切换
  useEffect(() => {
    if (!previewVisible || !canPreviewGroup || !keyboardNavigation || typeof document === 'undefined') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') switchPreview(-1);
      if (event.key === 'ArrowRight') switchPreview(1);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [previewVisible, canPreviewGroup, keyboardNavigation, switchPreview]);

  const handleClick: MouseEventHandler<HTMLDivElement> = event => {
    onClick?.(event);
    if (preview && status === 'loaded') {
      openPreview();
    }
  };

  const handleLoad: ReactEventHandler<HTMLImageElement> = event => {
    setStatusInfo({ src: event.currentTarget.getAttribute('src') ?? undefined, status: 'loaded' });
    onLoad?.(event);
  };

  const handleError: ReactEventHandler<HTMLImageElement> = event => {
    setStatusInfo({ src: event.currentTarget.getAttribute('src') ?? undefined, status: 'error' });
    onError?.(event);
  };

  // 失败态与加载态互斥：没有 src 时直接归入失败，不再显示加载中。
  const showError = !src || status === 'error';
  const showPlaceholder = !!src && status === 'loading';
  const displayStatus: ImageStatus = showError ? 'error' : status;
  const previewSrc = previewSources[safePreviewIndex] ?? src;

  return {
    imgRef: attachImg,
    status: displayStatus,
    showError,
    showPlaceholder,
    previewVisible,
    previewSrc,
    previewSources,
    previewIndex: safePreviewIndex,
    previewCount,
    canPreviewGroup,
    closePreview,
    show,
    switchPreview,
    goTo,
    handleClick,
    handleLoad,
    handleError
  };
}
