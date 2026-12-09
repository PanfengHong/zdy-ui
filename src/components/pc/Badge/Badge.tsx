import BadgeBase from '../../internal/Badge/BadgeBase';
import type { BadgeProps } from './types';

import './Badge.less';

const Badge = (props: BadgeProps) => <BadgeBase {...props} prefix="zdy-badge" />;

export default Badge;
