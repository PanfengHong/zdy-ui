/**
 * Sortable 共享工具。
 * 提供不依赖具体组件的重排算法与表格列宽锁定能力，
 * PC Table / List 与移动端 MTable / MList 复用同一套拖拽内核。
 */

/** 把 list 中 from 位置的元素移动到 to 位置，返回新数组。 */
export const reorder = <T,>(list: T[], from: number, to: number): T[] => {
  const next = list.slice();
  const [moved] = next.splice(from, 1);
  if (moved === undefined) return next;
  next.splice(to, 0, moved);
  return next;
};

interface LockedCell {
  el: HTMLElement;
  width: string;
}

// 同一时刻只会有一次拖拽，因此模块级缓存足够。
let lockedCells: LockedCell[] = [];

/** 计算元素祖先链上的累积 zoom（预览容器会用 zoom 缩小内容）。 */
const getAncestorZoom = (el: HTMLElement): number => {
  let zoom = 1;
  let node: HTMLElement | null = el.parentElement;
  while (node) {
    const value = Number.parseFloat(getComputedStyle(node).zoom);
    if (!Number.isNaN(value) && value > 0) zoom *= value;
    node = node.parentElement;
  }
  return zoom;
};

/**
 * 拖拽开始时锁定表格列宽。
 * 拖拽库会对被拖行应用 position: fixed，使该行脱离表格的列宽计算，
 * 若列宽由内容自适应就会在起拖瞬间发生跳动。
 * 这里按首个数据行实测的列宽给每个单元格写入内联宽度，拖拽结束后原样还原。
 * 祖先若存在 zoom，需要把宽度换算回缩放前的坐标系，拖拽行上的反向缩放才能与之抵消。
 */
export const lockTableColumnWidths = (table: HTMLTableElement | null) => {
  if (!table || lockedCells.length > 0) return;
  const referenceRow = table.querySelector("tbody tr");
  if (!referenceRow) return;

  const zoom = getAncestorZoom(table);
  const scale = zoom > 0 ? 1 / zoom : 1;
  const widths = Array.from(referenceRow.children).map(
    (cell) => cell.getBoundingClientRect().width * scale,
  );

  table.querySelectorAll("tr").forEach((row) => {
    Array.from(row.children).forEach((cell, index) => {
      const width = widths[index];
      if (!width) return;
      const el = cell as HTMLElement;
      lockedCells.push({ el, width: el.style.width });
      el.style.width = `${width}px`;
    });
  });
};

/** 还原拖拽前记录的单元格内联宽度。 */
export const unlockTableColumnWidths = () => {
  lockedCells.forEach(({ el, width }) => {
    el.style.width = width;
  });
  lockedCells = [];
};
