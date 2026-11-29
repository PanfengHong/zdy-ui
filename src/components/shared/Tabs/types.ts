/**
 * Tabs 组件族共享类型。
 * PC Tabs 与移动端 MTabs 共用激活项状态与切换规则，
 * 导航 DOM、指示器和内容动效由各端自行实现。
 */

export interface TabsOption {
  /** 选项卡唯一 key */
  key: string;
  /** 是否禁用 */
  disabled?: boolean;
}

export interface UseTabsOptions {
  /** 当前激活项（受控） */
  activeKey?: string;
  /** 默认激活项（非受控） */
  defaultActiveKey?: string;
  /** 激活项变化回调 */
  onChange?: (key: string) => void;
  /** 所有选项卡，用于默认项、禁用守卫和相邻项查找 */
  options: TabsOption[];
}

export interface UseTabsResult {
  activeKey: string | undefined;
  isActive: (key: string) => boolean;
  handleTabClick: (key: string) => void;
  getAdjacentKey: (key: string, step: number) => string | undefined;
}
