import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { SignatureLogicOptions, SignaturePoint } from './types';

const getDevicePixelRatio = () =>
  typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;

/**
 * PC 与移动端签名组件共用的画布逻辑：
 * 高清屏适配、指针绘制、笔迹回放、清空、导出与受控值同步。
 */
export function useSignature({
  value,
  defaultValue = null,
  width,
  height,
  penColor = '#000000',
  penWidth = 2,
  backgroundColor = '#ffffff',
  disabled = false,
  readOnly = false,
  onChange,
  onClear,
}: SignatureLogicOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<SignaturePoint[][]>([]);
  const baseImageRef = useRef<HTMLImageElement | null>(null);
  const drawingRef = useRef(false);
  const appliedValueRef = useRef<string | null>(null);
  const redrawRef = useRef<() => void>(() => {});
  const [hasContent, setHasContent] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  const blocked = disabled || readOnly;

  const getContext = useCallback(() => canvasRef.current?.getContext('2d') ?? null, []);

  const prepareContext = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = penColor;
      ctx.fillStyle = penColor;
      ctx.lineWidth = penWidth;
    },
    [penColor, penWidth]
  );

  const drawStrokes = useCallback(
    (ctx: CanvasRenderingContext2D, strokes: SignaturePoint[][]) => {
      strokes.forEach((stroke) => {
        if (stroke.length === 0) return;

        // 单点笔迹绘制为圆点，避免点击时不留下痕迹
        if (stroke.length === 1) {
          const point = stroke[0];
          ctx.beginPath();
          ctx.arc(point.x, point.y, penWidth / 2, 0, Math.PI * 2);
          ctx.fill();
          return;
        }

        ctx.beginPath();
        ctx.moveTo(stroke[0].x, stroke[0].y);
        for (let index = 1; index < stroke.length; index += 1) {
          ctx.lineTo(stroke[index].x, stroke[index].y);
        }
        ctx.stroke();
      });
    },
    [penWidth]
  );

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getContext();
    if (!canvas || !ctx) return;

    const dpr = getDevicePixelRatio();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (backgroundColor) {
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);
    }

    if (baseImageRef.current) {
      ctx.drawImage(baseImageRef.current, 0, 0, width, height);
    }

    prepareContext(ctx);
    drawStrokes(ctx, strokesRef.current);
  }, [getContext, width, height, backgroundColor, prepareContext, drawStrokes]);

  // 尺寸或 DPR 变化时重建画布并按当前笔迹/底图回放
  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = getDevicePixelRatio();
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    // 高度由宽度与内部比例自适应，窄容器中可等比缩小
    canvas.style.height = 'auto';
    redraw();
  }, [width, height, redraw]);

  // 保持 loadImage 引用稳定，避免尺寸或画笔变化时重复加载图片
  useLayoutEffect(() => {
    redrawRef.current = redraw;
  });

  const loadImage = useCallback((src: string, onLoaded?: () => void) => {
    let cancelled = false;
    const image = new Image();

    image.onload = () => {
      if (cancelled) return;
      baseImageRef.current = image;
      strokesRef.current = [];
      redrawRef.current();
      setHasContent(true);
      onLoaded?.();
    };

    image.onerror = () => {
      if (cancelled) return;
      baseImageRef.current = null;
      redrawRef.current();
      setHasContent(false);
    };

    image.src = src;
    return () => {
      cancelled = true;
    };
  }, []);

  // 受控值变化：加载外部签名图或清空
  useEffect(() => {
    if (value === undefined) return;

    if (!value) {
      baseImageRef.current = null;
      strokesRef.current = [];
      appliedValueRef.current = null;
      redrawRef.current();

      // 在微任务中同步空状态，避免在 effect 执行过程中直接触发额外渲染
      let cancelled = false;
      queueMicrotask(() => {
        if (!cancelled) setHasContent(false);
      });
      return () => {
        cancelled = true;
      };
    }

    if (value === appliedValueRef.current) return;

    // 加载成功后才记录已应用值，兼容 StrictMode 的 effect 重放
    return loadImage(value, () => {
      appliedValueRef.current = value;
    });
  }, [value, loadImage]);

  // 非受控模式：加载默认签名图，defaultValue 变化时同步更新
  useEffect(() => {
    if (value !== undefined) return;
    if (!defaultValue) return;

    return loadImage(defaultValue, () => {
      appliedValueRef.current = defaultValue;
    });
  }, [value, defaultValue, loadImage]);

  const getPoint = useCallback(
    (event: ReactPointerEvent<HTMLCanvasElement>): SignaturePoint | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;

      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;

      return {
        x: ((event.clientX - rect.left) / rect.width) * width,
        y: ((event.clientY - rect.top) / rect.height) * height,
      };
    },
    [width, height]
  );

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLCanvasElement>) => {
      if (blocked) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const canvas = canvasRef.current;
      const ctx = getContext();
      const point = getPoint(event);
      if (!canvas || !ctx || !point) return;

      event.preventDefault();
      canvas.setPointerCapture?.(event.pointerId);
      drawingRef.current = true;
      setIsDrawing(true);
      strokesRef.current.push([point]);

      prepareContext(ctx);
      ctx.beginPath();
      ctx.arc(point.x, point.y, penWidth / 2, 0, Math.PI * 2);
      ctx.fill();
    },
    [blocked, getContext, getPoint, prepareContext, penWidth]
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLCanvasElement>) => {
      if (blocked || !drawingRef.current) return;

      const ctx = getContext();
      const point = getPoint(event);
      const strokes = strokesRef.current;
      const stroke = strokes[strokes.length - 1];
      if (!ctx || !point || !stroke) return;

      const previous = stroke[stroke.length - 1];
      if (previous.x === point.x && previous.y === point.y) return;

      stroke.push(point);
      prepareContext(ctx);
      ctx.beginPath();
      ctx.moveTo(previous.x, previous.y);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
    },
    [blocked, getContext, getPoint, prepareContext]
  );

  const finishStroke = useCallback(
    (event: ReactPointerEvent<HTMLCanvasElement>) => {
      if (!drawingRef.current) return;

      drawingRef.current = false;
      setIsDrawing(false);

      const canvas = canvasRef.current;
      try {
        canvas?.releasePointerCapture(event.pointerId);
      } catch {
        // 指针未被捕获时忽略
      }

      const strokes = strokesRef.current;
      const stroke = strokes[strokes.length - 1];
      if (!stroke || stroke.length === 0) return;

      setHasContent(true);
      const dataUrl = canvas?.toDataURL('image/png');
      if (!dataUrl) return;

      appliedValueRef.current = dataUrl;
      onChange?.(dataUrl);
    },
    [onChange]
  );

  const clear = useCallback(() => {
    strokesRef.current = [];
    baseImageRef.current = null;
    appliedValueRef.current = null;
    redraw();
    setHasContent(false);
    onChange?.(null);
    onClear?.();
  }, [redraw, onChange, onClear]);

  const isEmpty = useCallback(
    () => strokesRef.current.length === 0 && !baseImageRef.current,
    []
  );

  const toDataURL = useCallback(
    (type = 'image/png', quality?: number) => canvasRef.current?.toDataURL(type, quality) ?? '',
    []
  );

  return {
    canvasRef,
    hasContent,
    isDrawing,
    clear,
    isEmpty,
    toDataURL,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp: finishStroke,
    handlePointerCancel: finishStroke,
  };
}
