import React, { Children, isValidElement } from 'react';
import classNames from 'classnames';
import type { MStepProps, MStepStatus, MStepsProps } from './types';

import './MSteps.less';

const FinishIcon: React.FC = () => (
  <svg viewBox="0 0 1024 1024" width="1em" height="1em" fill="currentColor" className="zdy-mobile-steps-icon-svg">
    <path d="M912 192h-24.9c-4.2 0-8.2 1.7-11.1 4.7L360 712.6 148.1 538.6a14.85 14.85 0 00-11.1-4.7H112c-6.5 0-10.3 7.4-6.5 12.6l246 209.6c3.3 2.8 8.1 2.8 11.4 0l555.6-551.3c3.8-5.2 0-12.6-6.5-12.6z" />
  </svg>
);

const ErrorIcon: React.FC = () => (
  <svg viewBox="0 0 1024 1024" width="1em" height="1em" fill="currentColor" className="zdy-mobile-steps-icon-svg">
    <path d="M563.8 512l262.5-312.9c4.4-5.2.7-13.1-6.1-13.1h-79.8c-4.7 0-9.2 2.1-12.3 5.7L511.6 449.8 295.1 191.7c-3-3.6-7.5-5.7-12.3-5.7H203c-6.8 0-10.5 7.9-6.1 13.1L459.4 512 196.9 824.9A7.98 7.98 0 00203 838h79.8c4.7 0 9.2-2.1 12.3-5.7l216.5-258.1 216.5 258.1c3 3.6 7.5 5.7 12.3 5.7h79.8c6.8 0 10.5-7.9 6.1-13.1L563.8 512z" />
  </svg>
);

const getStepStatus = (
  index: number,
  current: number,
  status: MStepStatus,
  stepStatus?: MStepStatus
): MStepStatus => {
  if (stepStatus) return stepStatus;
  if (status === 'error' && index === current) return 'error';
  if (index < current) return 'finish';
  if (index === current) return status;
  return 'wait';
};

const renderIcon = (
  index: number,
  status: MStepStatus,
  customIcon?: React.ReactNode,
  percent?: number
): React.ReactNode => {
  if (customIcon) return customIcon;
  if (status === 'finish') return <FinishIcon />;
  if (status === 'error') return <ErrorIcon />;

  if (status === 'process' && typeof percent === 'number') {
    const value = Math.min(100, Math.max(0, percent));
    const radius = 9;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (circumference * value) / 100;
    return (
      <span className="zdy-mobile-steps-progress">
        <svg viewBox="0 0 24 24" width="100%" height="100%">
          <circle
            cx="12"
            cy="12"
            r={radius}
            fill="none"
            stroke="var(--zdy-border-color-split, #e8e8e8)"
            strokeWidth="2.5"
          />
          <circle
            cx="12"
            cy="12"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 12 12)"
          />
        </svg>
        <span className="zdy-mobile-steps-progress-text">{value}%</span>
      </span>
    );
  }

  return index + 1;
};

type StepComponent = React.ComponentType<MStepProps> & { displayName?: string };

const isStepElement = (child: React.ReactNode): child is React.ReactElement<MStepProps> => {
  if (!isValidElement(child) || typeof child.type === 'string') return false;
  return (child.type as StepComponent).displayName === 'Step';
};

const MSteps: React.FC<MStepsProps> & {
  Step: React.FC<MStepProps>;
} = ({
  current = 0,
  initial = 0,
  direction = 'horizontal',
  status = 'process',
  size = 'default',
  labelPlacement,
  percent,
  type = 'default',
  onChange,
  children,
  className = '',
  style
}) => {
  const resolvedLabelPlacement = labelPlacement ?? 'vertical';
  const stepElements = Children.toArray(children).filter(isStepElement);
  const total = stepElements.length;
  const realCurrent = current - initial;

  const containerClass = classNames(
    'zdy-mobile-steps',
    `zdy-mobile-steps--${direction}`,
    `zdy-mobile-steps--${size}`,
    `zdy-mobile-steps--${type}`,
    `zdy-mobile-steps--label-${resolvedLabelPlacement}`,
    className
  );

  return (
    <div className={containerClass} style={style}>
      {stepElements.map((stepEl, index) => {
        const {
          title,
          description,
          icon,
          status: stepStatus,
          disabled,
          onClick,
        } = stepEl.props;

        const computedStatus = getStepStatus(index, realCurrent, status, stepStatus);
        const isLast = index === total - 1;
        const clickable = !!onChange || !!onClick || type === 'navigation';

        const activate = () => {
          if (disabled) return;
          onChange?.(initial + index);
        };

        const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
          onClick?.(e);
          activate();
        };

        const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          onClick?.(e);
          activate();
        };

        const stepClass = classNames(
          'zdy-mobile-steps-item',
          `zdy-mobile-steps-item--${computedStatus}`,
          {
            'zdy-mobile-steps-item--last': isLast,
            'zdy-mobile-steps-item--clickable': clickable && !disabled,
            'zdy-mobile-steps-item--disabled': disabled,
            'zdy-mobile-steps-item--custom-icon': !!icon,
          }
        );

        return (
          <div
            key={index}
            className={stepClass}
            role={clickable && !disabled ? 'button' : undefined}
            tabIndex={clickable && !disabled ? 0 : undefined}
            aria-disabled={disabled || undefined}
            aria-current={computedStatus === 'process' ? 'step' : undefined}
            onClick={clickable && !disabled ? handleClick : undefined}
            onKeyDown={clickable && !disabled ? handleKeyDown : undefined}
          >
            <div className="zdy-mobile-steps-item-container">
              <div className="zdy-mobile-steps-item-icon">
                {renderIcon(
                  index,
                  computedStatus,
                  icon,
                  computedStatus === 'process' ? percent : undefined
                )}
              </div>
              <div className="zdy-mobile-steps-item-content">
                {title !== undefined && title !== null && (
                  <div className="zdy-mobile-steps-item-title">{title}</div>
                )}
                {description !== undefined && description !== null && (
                  <div className="zdy-mobile-steps-item-description">{description}</div>
                )}
              </div>
            </div>
            {!isLast && <div className="zdy-mobile-steps-item-tail" />}
          </div>
        );
      })}
    </div>
  );
};

const Step: React.FC<MStepProps> = ({ children }) => <>{children}</>;
Step.displayName = 'Step';

MSteps.Step = Step;

export default MSteps;
