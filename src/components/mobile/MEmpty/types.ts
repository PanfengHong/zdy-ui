/**
 * 移动端空状态组件类型。
 * 保持与 PC Empty 相同的 image / description / children 语义，
 * 并补充移动端常用的标题层级。
 */
import type { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export interface MEmptyProps extends BaseComponentProps {
  /** 自定义插画：string 作为图片地址，false 不显示，ReactNode 直接渲染 */
  image?: ReactNode;
  /** 插画自定义样式 */
  imageStyle?: React.CSSProperties;
  /** 主文案，移动端空状态标题 */
  title?: ReactNode;
  /** 次级说明，默认“暂无数据”，传 null 不渲染 */
  description?: ReactNode;
  /** 底部操作区，通常放 MButton */
  children?: ReactNode;
}
