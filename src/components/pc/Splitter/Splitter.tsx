import { Children, Fragment, isValidElement, useRef, useState } from 'react';
import classNames from 'classnames';
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactElement
} from 'react';
import type { SplitterPanelProps, SplitterProps } from './types';

import './Splitter.less';

interface PanelConstraint {
  min: number;
  max: number;
}

// 依据 defaultSize 计算初始占比，未设置的项均分剩余空间，并归一化到 100
const getDefaultSizes = (panels: SplitterPanelProps[]): number[] => {
  const count = panels.length;
  if (count === 0) return [];

  const specified = panels.map(panel => (
    typeof panel.defaultSize === 'number' ? Math.max(0, panel.defaultSize) : null
  ));
  const specifiedTotal = specified.reduce<number>((sum, size) => sum + (size ?? 0), 0);
  const autoCount = specified.filter(size => size === null).length;

  let result: number[];
  if (autoCount === 0) {
    const total = specifiedTotal > 0 ? specifiedTotal : count;
    result = specified.map(size => ((size as number) / total) * 100);
  } else {
    const autoSize = Math.max(0, 100 - specifiedTotal) / autoCount;
    result = specified.map(size => (size === null ? autoSize : size));
  }

  const total = result.reduce((sum, size) => sum + size, 0);
  return total > 0 ? result.map(size => (size / total) * 100) : result;
};

// 面板仅作为配置载体，实际布局由 Splitter 统一渲染
const SplitterPanel = ({ children }: SplitterPanelProps) => <>{children}</>;

interface SplitterRootProps extends SplitterProps {
  panelProps: SplitterPanelProps[];
}

const SplitterRoot = ({
  vertical = false,
  barSize = 6,
  onResize,
  onResizeEnd,
  className = '',
  style,
  panelProps
}: SplitterRootProps) => {
  const count = panelProps.length;
  const defaultSizes = getDefaultSizes(panelProps);
  const [sizes, setSizes] = useState<number[]>(defaultSizes);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);

  // 面板数量变化时回退到按配置重新计算的占比
  const effectiveSizes = sizes.length === count ? sizes : defaultSizes;

  const containerRef = useRef<HTMLDivElement>(null);

  const constraints: PanelConstraint[] = panelProps.map(panel => ({
    min: Math.max(0, panel.min ?? 0),
    max: Math.min(100, panel.max ?? 100)
  }));

  const commitSizes = (next: number[]) => {
    setSizes(next);
    onResize?.(next);
  };

  // 调整第 index 与 index+1 个面板的占比，并满足两侧 min/max 约束
  const applyDelta = (baseSizes: number[], index: number, delta: number): number[] => {
    const pairTotal = baseSizes[index] + baseSizes[index + 1];
    const leftConstraint = constraints[index];
    const rightConstraint = constraints[index + 1];
    const lower = Math.max(leftConstraint.min, pairTotal - rightConstraint.max);
    const upper = Math.max(lower, Math.min(leftConstraint.max, pairTotal - rightConstraint.min));
    const left = Math.min(Math.max(baseSizes[index] + delta, lower), upper);

    const next = [...baseSizes];
    next[index] = left;
    next[index + 1] = pairTotal - left;
    return next;
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>, index: number) => {
    if (event.button !== 0) return;
    event.preventDefault();

    const container = containerRef.current;
    if (!container) return;

    const startSizes = [...effectiveSizes];
    const startPos = vertical ? event.clientY : event.clientX;
    const previousUserSelect = document.body.style.userSelect;
    const previousCursor = document.body.style.cursor;
    let latestSizes = startSizes;

    setDraggingIndex(index);
    document.body.style.userSelect = 'none';
    document.body.style.cursor = vertical ? 'row-resize' : 'col-resize';

    const handleMove = (moveEvent: PointerEvent) => {
      const root = containerRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const totalSize = vertical ? rect.height : rect.width;
      const available = totalSize - (count - 1) * barSize;
      if (available <= 0) return;

      const currentPos = vertical ? moveEvent.clientY : moveEvent.clientX;
      const delta = ((currentPos - startPos) / available) * 100;
      latestSizes = applyDelta(startSizes, index, delta);
      commitSizes(latestSizes);
    };

    const handleEnd = () => {
      document.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerup', handleEnd);
      document.removeEventListener('pointercancel', handleEnd);
      document.body.style.userSelect = previousUserSelect;
      document.body.style.cursor = previousCursor;
      setDraggingIndex(null);
      onResizeEnd?.(latestSizes);
    };

    document.addEventListener('pointermove', handleMove);
    document.addEventListener('pointerup', handleEnd);
    document.addEventListener('pointercancel', handleEnd);
  };

  const handleBarKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>, index: number) => {
    const step = event.shiftKey ? 10 : 2;
    let direction = 0;

    if (vertical) {
      if (event.key === 'ArrowUp') direction = -1;
      if (event.key === 'ArrowDown') direction = 1;
    } else {
      if (event.key === 'ArrowLeft') direction = -1;
      if (event.key === 'ArrowRight') direction = 1;
    }
    if (direction === 0) return;

    event.preventDefault();
    const next = applyDelta(effectiveSizes, index, direction * step);
    setSizes(next);
    onResize?.(next);
    onResizeEnd?.(next);
  };

  return (
    <div
      ref={containerRef}
      className={classNames(
        'zdy-splitter',
        { 'zdy-splitter--vertical': vertical },
        className
      )}
      style={style}
    >
      {panelProps.map((panel, index) => (
        <Fragment key={index}>
          {index > 0 && (
            <div
              className={classNames('zdy-splitter-bar', {
                'zdy-splitter-bar--dragging': draggingIndex === index - 1
              })}
              style={{ flex: `0 0 ${barSize}px` }}
              role="separator"
              tabIndex={0}
              aria-orientation={vertical ? 'horizontal' : 'vertical'}
              aria-valuenow={Math.round(effectiveSizes[index - 1] ?? 0)}
              aria-valuemin={Math.round(constraints[index - 1]?.min ?? 0)}
              aria-valuemax={Math.round(constraints[index - 1]?.max ?? 100)}
              onPointerDown={event => handlePointerDown(event, index - 1)}
              onKeyDown={event => handleBarKeyDown(event, index - 1)}
            >
              <span className="zdy-splitter-bar-handle" />
            </div>
          )}
          <div
            className={classNames('zdy-splitter-panel', panel.className)}
            style={{ ...panel.style, flex: `${effectiveSizes[index] ?? 0} 1 0px` }}
          >
            {panel.children}
          </div>
        </Fragment>
      ))}
    </div>
  );
};

const Splitter = (props: SplitterProps) => {
  const panelProps = Children.toArray(props.children)
    .filter((child): child is ReactElement<SplitterPanelProps> => (
      isValidElement(child) && child.type === SplitterPanel
    ))
    .map(panel => panel.props);

  return <SplitterRoot {...props} panelProps={panelProps} />;
};

Splitter.Panel = SplitterPanel;

export default Splitter;
