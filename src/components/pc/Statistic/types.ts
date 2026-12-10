import type { CSSProperties, ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types';

export type StatisticIconVariant = 'primary' | 'success' | 'warning' | 'danger';

export type StatisticTrend = 'up' | 'down';

export interface StatisticProps extends BaseComponentProps {
  /** 数值标题 */
  title?: ReactNode;
  /** 数值 */
  value?: number | string;
  /** 小数位数，不传时保留原值的小数 */
  precision?: number;
  /** 前缀，如货币符号 */
  prefix?: ReactNode;
  /** 后缀，如单位 */
  suffix?: ReactNode;
  /** 千分位分隔符，传空字符串可关闭分组 */
  groupSeparator?: string;
  /** 小数点符号 */
  decimalSeparator?: string;
  /** 自定义格式化，优先级高于 precision 与分隔符 */
  formatter?: (value: number | string) => ReactNode;
  /** 数值区域样式 */
  valueStyle?: CSSProperties;
  /** 加载状态 */
  loading?: boolean;
  /** 左侧图标 */
  icon?: ReactNode;
  /** 图标底色语义 */
  iconVariant?: StatisticIconVariant;
  /** 趋势方向，决定箭头与默认颜色 */
  trend?: StatisticTrend;
  /** 趋势数值，如 12.5% */
  trendValue?: ReactNode;
  /** 趋势说明，如 较上周 */
  trendLabel?: ReactNode;
  /** 趋势颜色覆盖 */
  trendColor?: string;
}
