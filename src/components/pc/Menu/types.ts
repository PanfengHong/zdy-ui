import type { BaseComponentProps } from '../../../types';
import type {
  MenuItemBaseProps,
  MenuMode,
  MenuTheme,
  SubMenuBaseProps
} from '../../shared/Menu/types';

export type { MenuMode, MenuTheme } from '../../shared/Menu/types';

export type MenuItemProps = MenuItemBaseProps;
export type SubMenuProps = SubMenuBaseProps;

export interface MenuProps extends BaseComponentProps {
  mode?: MenuMode;
  theme?: MenuTheme;
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  openKeys?: string[];
  defaultOpenKeys?: string[];
  inlineCollapsed?: boolean;
  onSelect?: (key: string) => void;
  onOpenChange?: (keys: string[]) => void;
  children?: React.ReactNode;
}
