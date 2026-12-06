import type { BaseComponentProps } from '../../../types';
import type { QRCodeLevel, QRCodeStatus } from '../../internal/QRCode/types';

export type { QRCodeLevel, QRCodeStatus } from '../../internal/QRCode/types';

export interface BaseQRCodeProps extends BaseComponentProps {
  /** 二维码内容，支持文本、链接、中文等 */
  value: string;
  /** 二维码尺寸（宽高相同），默认 160 */
  size?: number;
  /** 纠错级别，默认 M */
  level?: QRCodeLevel;
  /** 深色模块颜色，默认 #000 */
  color?: string;
  /** 背景颜色，默认 #fff */
  bgColor?: string;
  /** 静区宽度（单位：模块），默认 2 */
  marginSize?: number;
  /** 是否显示边框，默认 true */
  bordered?: boolean;
  /** 中心图标地址 */
  icon?: string;
  /** 中心图标尺寸，默认 size 的 20% */
  iconSize?: number;
  /** 展示状态，默认 active */
  status?: QRCodeStatus;
  /** 过期状态下点击刷新的回调 */
  onRefresh?: () => void;
}
