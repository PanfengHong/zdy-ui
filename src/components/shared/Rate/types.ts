export type RateSize = 'small' | 'default' | 'large';

export interface RateStarIconProps {
  fill: number;
  className?: string;
}

export interface UseRateOptions {
  count: number;
  value?: number;
  defaultValue: number;
  allowHalf: boolean;
  allowClear: boolean;
  disabled: boolean;
  onChange?: (value: number) => void;
  onHoverChange?: (value: number) => void;
}

export interface UseRateResult {
  value: number;
  displayValue: number;
  hoverValue: number;
  getStarFill: (starIndex: number) => number;
  getValueFromPosition: (starIndex: number, ratio: number) => number;
  select: (starIndex: number, ratio: number) => void;
  updateHover: (value: number) => void;
  clearHover: () => void;
}
