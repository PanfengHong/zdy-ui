import type { BaseComponentProps } from '../../../types';
import type {
  CollapseExpandIconPosition,
  CollapsePanelBaseProps
} from '../../shared/Collapse/types';

export type {
  CollapseExpandIconPosition,
  CollapseCollapsible
} from '../../shared/Collapse/types';

export type CollapsePanelProps = CollapsePanelBaseProps;

export interface CollapseProps extends BaseComponentProps {
  activeKey?: string[] | string;
  defaultActiveKey?: string[] | string;
  accordion?: boolean;
  bordered?: boolean;
  ghost?: boolean;
  expandIcon?: React.ReactNode;
  expandIconPosition?: CollapseExpandIconPosition;
  destroyInactivePanel?: boolean;
  onChange?: (key: string[]) => void;
  children?: React.ReactNode;
}
