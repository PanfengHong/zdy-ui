/**
 * Image / MImage 静态调用模式的挂载容器。
 * 创建一个隐藏容器渲染组件实例，预览层仍由组件自身 portal 到 body；
 * 关闭时统一卸载，避免遗留 DOM 与 React root。
 */
import type { ReactElement } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';

interface StaticPreviewEntry {
  root: ReturnType<typeof createRoot>;
  container: HTMLElement;
  cleanup: () => void;
}

let activePreview: StaticPreviewEntry | null = null;

export function showStaticPreview(render: (onClose: () => void) => ReactElement) {
  if (typeof document === 'undefined') return;

  closeStaticPreview();

  const container = document.createElement('div');
  container.className = 'zdy-image-static-preview-root';
  container.style.display = 'none';
  document.body.appendChild(container);
  const root = createRoot(container);
  let cleaned = false;

  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    root.unmount();
    container.remove();
    if (activePreview?.root === root) {
      activePreview = null;
    }
  };

  activePreview = { root, container, cleanup };
  flushSync(() => {
    root.render(render(cleanup));
  });
}

export function closeStaticPreview() {
  activePreview?.cleanup();
}
