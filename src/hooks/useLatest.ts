/**
 * 将最新值同步到 ref 的通用 hook。
 * 常用于事件监听、定时器等长生命周期回调，避免闭包捕获到旧的 props/state。
 * 返回的 ref 引用稳定，可作为 effect 依赖而不触发重复绑定。
 */
import { useEffect, useRef } from 'react';

export function useLatest<T>(value: T) {
  // ref 只创建一次，后续每次渲染只更新 current。
  const ref = useRef(value);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref;
}
