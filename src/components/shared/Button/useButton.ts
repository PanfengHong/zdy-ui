/**
 * Button / MButton 共享的 props 归一化 hook。
 * 统一默认值、状态 class 拼装和 disabled || loading 禁用语义；
 * options 用于保留两端差异：PC 支持前后缀与显式 shape，移动端可省略前后缀且默认 shape 不渲染 class。
 */
import classNames from 'classnames';
import type { BaseButtonProps } from '../../../types';

export interface UseButtonOptions {
  classPrefix: string;
  includeAffixes?: boolean;
  omitDefaultShape?: boolean;
}

export function useButton(props: BaseButtonProps, options: UseButtonOptions) {
  const {
    type = 'default',
    size = 'medium',
    shape,
    disabled = false,
    loading = false,
    prefix,
    suffix,
    onClick,
    className = '',
    style,
    children
  } = props;
  const { classPrefix, includeAffixes = true, omitDefaultShape = false } = options;
  // omitDefaultShape=true 时未传 shape 视为 default，且 default 不输出额外 shape class。
  const shapeValue = omitDefaultShape ? shape ?? 'default' : shape;
  const showShapeClass = omitDefaultShape ? shapeValue !== 'default' : Boolean(shapeValue);

  return {
    buttonProps: {
      className: classNames(
        classPrefix,
        `${classPrefix}--${type}`,
        `${classPrefix}--${size}`,
        { [`${classPrefix}--shape-${shapeValue}`]: showShapeClass },
        { [`${classPrefix}--disabled`]: disabled },
        { [`${classPrefix}--loading`]: loading },
        className
      ),
      style,
      // loading 期间同时禁用按钮，避免重复提交。
      disabled: disabled || loading,
      onClick
    },
    loading,
    // includeAffixes=false 时移动端不渲染前后缀。
    prefix: includeAffixes ? prefix : undefined,
    suffix: includeAffixes ? suffix : undefined,
    children
  };
}
