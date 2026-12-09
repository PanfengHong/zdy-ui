import React from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import type {
  DropResult,
  DraggableProvided,
  DroppableProvided,
} from "@hello-pangea/dnd";

import "./Sortable.less";

let droppableSeed = 0;

/** 拖拽手柄需要的 props，透传给自定义手柄元素即可。 */
export type SortableHandleProps =
  | DraggableProvided["dragHandleProps"]
  | null;

export interface SortableProviderProps {
  /** 拖拽结束回调，参数为拖拽前后的最终下标（当前列表内），仅在有实际移动时触发 */
  onDragEnd: (fromIndex: number, toIndex: number) => void;
  /** 拖拽即将开始前触发，可用于锁定表格列宽等准备工作 */
  onBeforeDragStart?: () => void;
  /** 每次拖拽结束（含取消）都会触发，用于释放拖拽期间的临时处理 */
  onDragFinished?: () => void;
  children: React.ReactNode;
}

/**
 * 拖拽上下文。统一把拖拽库的 DropResult 归约为 from/to 下标，
 * 各业务组件只需关心重排本身。
 */
export const SortableProvider: React.FC<SortableProviderProps> = ({
  onDragEnd,
  onBeforeDragStart,
  onDragFinished,
  children,
}) => {
  const handleBeforeDragStart = React.useCallback(() => {
    onBeforeDragStart?.();
  }, [onBeforeDragStart]);

  const handleDragEnd = React.useCallback(
    (result: DropResult) => {
      const from = result.source.index;
      const to = result.destination?.index;
      if (to !== undefined && from !== to) {
        onDragEnd(from, to);
      }
      onDragFinished?.();
    },
    [onDragEnd, onDragFinished],
  );

  return (
    <DragDropContext
      onBeforeDragStart={handleBeforeDragStart}
      onDragEnd={handleDragEnd}
    >
      {children}
    </DragDropContext>
  );
};

export interface SortableDroppableProps {
  /** 同一上下文内需唯一；不传时自动生成 */
  droppableId?: string;
  /** 容器标签，表格场景传 tbody 以保持合法的表格结构 */
  as?: "div" | "tbody";
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/** 可放置容器，内部自动挂载占位元素，保证拖拽过程中的布局平滑过渡。 */
export const SortableDroppable: React.FC<SortableDroppableProps> = ({
  droppableId,
  as = "div",
  className,
  style,
  children,
}) => {
  const [generatedId] = React.useState(
    () => `zdy-sortable-${++droppableSeed}`,
  );
  const id = droppableId ?? generatedId;
  const Component = as as React.ElementType;

  return (
    <Droppable droppableId={id}>
      {(provided: DroppableProvided) => (
        <Component
          ref={provided.innerRef}
          {...provided.droppableProps}
          className={className}
          style={style}
        >
          {children}
          {provided.placeholder}
        </Component>
      )}
    </Droppable>
  );
};

export interface SortableItemRenderState {
  innerRef: DraggableProvided["innerRef"];
  draggableProps: DraggableProvided["draggableProps"];
  dragHandleProps: SortableHandleProps;
  isDragging: boolean;
}

export interface SortableItemProps {
  /** 列表内唯一标识 */
  draggableId: string | number;
  index: number;
  children: (state: SortableItemRenderState) => React.ReactNode;
}

/**
 * 可拖拽项。通过 render prop 把拖拽能力交给具体元素，
 * 组件本身不注入额外 DOM，保持各端原有结构。
 */
export const SortableItem: React.FC<SortableItemProps> = ({
  draggableId,
  index,
  children,
}) => (
  <Draggable draggableId={String(draggableId)} index={index}>
    {(provided: DraggableProvided, snapshot) =>
      children({
        innerRef: provided.innerRef,
        draggableProps: provided.draggableProps,
        dragHandleProps: provided.dragHandleProps,
        isDragging: snapshot.isDragging,
      }) as React.ReactElement
    }
  </Draggable>
);
