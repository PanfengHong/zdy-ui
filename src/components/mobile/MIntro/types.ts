import type { CSSProperties, ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type MIntroPlacement =
  | 'top'
  | 'topLeft'
  | 'topRight'
  | 'bottom'
  | 'bottomLeft'
  | 'bottomRight'
  | 'left'
  | 'right';

export interface MIntroStep {
  /** 目标元素：选择器、元素或返回元素的函数 */
  target: string | HTMLElement | (() => HTMLElement | null);
  title?: ReactNode;
  content?: ReactNode;
  placement?: MIntroPlacement;
  /** 气泡容器自定义类名与样式 */
  className?: string;
  style?: CSSProperties;
  /** 是否允许点击高亮区域下的目标元素 */
  allowClickTarget?: boolean;
  nextBtnText?: string;
  prevBtnText?: string;
  doneBtnText?: string;
  hidePrev?: boolean;
  hideNext?: boolean;
}

export interface MIntroButtonContext {
  current: number;
  total: number;
  next: () => void;
  prev: () => void;
  skip: () => void;
  done: () => void;
}

export interface MIntroProps extends BaseComponentProps {
  steps: MIntroStep[];
  defaultOpen?: boolean;
  open?: boolean;
  current?: number;
  defaultCurrent?: number;
  mask?: boolean;
  maskClosable?: boolean;
  showSteps?: boolean;
  showSkip?: boolean;
  allowKeyboard?: boolean;
  /** 内联渲染到最近定位父级，用于手机预览等受限容器 */
  inline?: boolean;
  padding?: number;
  borderRadius?: number;
  scrollIntoView?: boolean;
  highlightColor?: string;
  zIndex?: number;
  onOpenChange?: (open: boolean) => void;
  onCurrentChange?: (current: number) => void;
  onChange?: (current: number) => void;
  onClose?: () => void;
  onDone?: () => void;
  onSkip?: () => void;
  onNext?: (current: number) => void;
  onPrev?: (current: number) => void;
  renderButtons?: (ctx: MIntroButtonContext) => ReactNode;
}
