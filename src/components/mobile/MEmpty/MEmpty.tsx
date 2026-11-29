import React from 'react';
import classNames from 'classnames';
import type { MEmptyProps } from './types';

import './MEmpty.less';

// 与 MList / MTable 空态一致的移动端描边插画
const DefaultEmptyImage: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg
    className="zdy-mobile-empty-img"
    style={style}
    width="64"
    height="41"
    viewBox="0 0 64 41"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      className="zdy-mobile-empty-icon-stroke"
      d="M24 35C24 35 28 31 32 31C36 31 40 35 40 35"
    />
    <circle className="zdy-mobile-empty-icon-fill" cx="44" cy="17" r="1" />
    <circle className="zdy-mobile-empty-icon-fill" cx="20" cy="17" r="1" />
    <rect className="zdy-mobile-empty-icon-stroke" x="4" y="6" width="56" height="31" rx="2" />
    <path className="zdy-mobile-empty-icon-stroke" d="M4 14L32 6L60 14" />
    <circle className="zdy-mobile-empty-icon-stroke" cx="32" cy="22" r="3" />
  </svg>
);

const MEmpty: React.FC<MEmptyProps> = ({
  image,
  imageStyle,
  title,
  description = '暂无数据',
  children,
  className = '',
  style
}) => {
  let imageNode: React.ReactNode = null;
  if (image === false) {
    imageNode = null;
  } else if (image === undefined || image === null) {
    imageNode = <DefaultEmptyImage style={imageStyle} />;
  } else {
    imageNode =
      typeof image === 'string' ? (
        <img className="zdy-mobile-empty-img" src={image} alt="" style={imageStyle} />
      ) : (
        <div className="zdy-mobile-empty-img" style={imageStyle}>
          {image}
        </div>
      );
  }

  return (
    <div
      className={classNames(
        'zdy-mobile-empty',
        { 'zdy-mobile-empty--with-title': title !== null && title !== undefined },
        className
      )}
      style={style}
    >
      {imageNode}
      {title !== null && title !== undefined && (
        <div className="zdy-mobile-empty-title">{title}</div>
      )}
      {description !== null && description !== undefined && (
        <div className="zdy-mobile-empty-description">{description}</div>
      )}
      {children && <div className="zdy-mobile-empty-footer">{children}</div>}
    </div>
  );
};

export default MEmpty;
