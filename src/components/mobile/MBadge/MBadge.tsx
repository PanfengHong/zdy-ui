import BadgeBase from '../../internal/Badge/BadgeBase';
import type { MBadgeProps } from './types';

import './MBadge.less';

const MBadge = (props: MBadgeProps) => <BadgeBase {...props} prefix="zdy-mobile-badge" />;

export default MBadge;
