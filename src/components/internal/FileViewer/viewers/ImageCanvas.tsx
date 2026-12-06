import { useEffect, useRef, useState } from 'react';
import { useDragClickGuard, usePointerDrag } from '../../../../hooks';

interface ImageCanvasProps {
  src: string;
  alt?: string;
  onClose: () => void;
}

interface ViewState {
  scale: number;
  rotation: number;
  offset: { x: number; y: number };
}

const MIN_SCALE = 0.25;
const MAX_SCALE = 4;
const SCALE_STEP = 0.25;
const WHEEL_ZOOM_IN = 1.1;
const WHEEL_ZOOM_OUT = 0.9;

const defaultView: ViewState = { scale: 1, rotation: 0, offset: { x: 0, y: 0 } };

const ImageCanvas = ({ src, alt = '', onClose }: ImageCanvasProps) => {
  const [view, setView] = useState<ViewState>(defaultView);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragOriginRef = useRef(view.offset);
  const dragClickGuard = useDragClickGuard();

  const { onPointerDown } = usePointerDrag({
    axis: 'both',
    minDistance: 3,
    onStart: () => {
      dragClickGuard.reset();
      dragOriginRef.current = view.offset;
    },
    onMove: (state) => {
      setView((prev) => ({
        ...prev,
        offset: {
          x: dragOriginRef.current.x + state.dx,
          y: dragOriginRef.current.y + state.dy,
        },
      }));
      if (state.moved) {
        dragClickGuard.markDragged();
      }
    },
  });

  // 滚轮缩放：以光标所在位置为锚点，保持光标下的内容不移动。
  useEffect(() => {
    const node = stageRef.current;
    if (!node) return undefined;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();

      const rect = node.getBoundingClientRect();
      const pointerX = event.clientX - (rect.left + rect.width / 2);
      const pointerY = event.clientY - (rect.top + rect.height / 2);
      const factor = event.deltaY < 0 ? WHEEL_ZOOM_IN : WHEEL_ZOOM_OUT;

      setView((prev) => {
        const nextScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, prev.scale * factor));
        if (nextScale === prev.scale) return prev;

        const ratio = nextScale / prev.scale;
        return {
          ...prev,
          scale: nextScale,
          offset: {
            x: pointerX - ratio * (pointerX - prev.offset.x),
            y: pointerY - ratio * (pointerY - prev.offset.y),
          },
        };
      });
    };

    node.addEventListener('wheel', handleWheel, { passive: false });
    return () => node.removeEventListener('wheel', handleWheel);
  }, []);

  const zoomBy = (step: number) => {
    setView((prev) => ({
      ...prev,
      scale: Math.min(MAX_SCALE, Math.max(MIN_SCALE, prev.scale + step)),
    }));
  };

  const reset = () => setView(defaultView);

  return (
    <>
      <div
        ref={stageRef}
        className="zdy-image-preview-stage"
        onPointerDown={onPointerDown}
        onClickCapture={dragClickGuard.onClickCapture}
        onClick={(event) => {
          event.stopPropagation();
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
        onDoubleClick={() =>
          setView((prev) =>
            prev.scale > 1 ? { ...prev, scale: 1, offset: { x: 0, y: 0 } } : { ...prev, scale: 2 }
          )
        }
      >
        <img
          className="zdy-image-preview-img"
          src={src}
          alt={alt}
          draggable={false}
          style={{
            transform: `translate(${view.offset.x}px, ${view.offset.y}px) rotate(${view.rotation}deg) scale(${view.scale})`,
          }}
        />
      </div>

      <div className="zdy-image-preview-toolbar" onClick={(event) => event.stopPropagation()}>
        <button type="button" title="缩小" aria-label="缩小" onClick={() => zoomBy(-SCALE_STEP)}>
          −
        </button>
        <span className="zdy-image-preview-percent">{Math.round(view.scale * 100)}%</span>
        <button type="button" title="放大" aria-label="放大" onClick={() => zoomBy(SCALE_STEP)}>
          ＋
        </button>
        <button
          type="button"
          title="旋转"
          aria-label="旋转"
          onClick={() => setView((prev) => ({ ...prev, rotation: prev.rotation + 90 }))}
        >
          ↻
        </button>
        <button type="button" title="重置" aria-label="重置" onClick={reset}>
          重置
        </button>
        <span className="zdy-image-preview-divider" />
        <a href={src} download title="下载">
          下载
        </a>
        <button
          type="button"
          title="在新窗口打开"
          onClick={() => window.open(src, '_blank', 'noopener,noreferrer')}
        >
          新窗口
        </button>
      </div>
    </>
  );
};

export default ImageCanvas;
