import { useMemo } from 'react';
import classNames from 'classnames';
import Icon from '../Icon/Icon';
import { buildQRCodePath, generateQRCodeMatrix } from '../../internal/QRCode/generate';
import type { BaseQRCodeProps } from './types';

import './QRCode.less';

const QRCode = ({
  value,
  size = 160,
  level = 'M',
  color = '#000000',
  bgColor = '#ffffff',
  marginSize = 2,
  bordered = true,
  icon,
  iconSize,
  status = 'active',
  onRefresh,
  className = '',
  style,
}: BaseQRCodeProps) => {
  const matrix = useMemo(() => generateQRCodeMatrix(value, level), [value, level]);
  const margin = Math.max(0, marginSize);
  const actualIconSize = iconSize ?? Math.round(size * 0.2);

  const viewBox = matrix ? matrix.count + margin * 2 : 0;
  const path = useMemo(
    () => (matrix ? buildQRCodePath(matrix, margin) : ''),
    [matrix, margin]
  );

  return (
    <div
      role="img"
      aria-label="二维码"
      className={classNames(
        'zdy-qrcode',
        {'zdy-qrcode--bordered': bordered},
        className
      )}
      style={{ width: size, height: size, ...style }}
    >
      {matrix ? (
        <>
          <svg
            className="zdy-qrcode__svg"
            viewBox={`0 0 ${viewBox} ${viewBox}`}
            width="100%"
            height="100%"
            shapeRendering="crispEdges"
            aria-hidden="true"
            focusable="false"
          >
            <rect width={viewBox} height={viewBox} fill={bgColor} />
            <path d={path} fill={color} />
          </svg>
          {icon && (
            <span
              className="zdy-qrcode__icon"
              style={{ width: actualIconSize, height: actualIconSize }}
            >
              <img src={icon} alt="" />
            </span>
          )}
          {status !== 'active' && (
            <div className="zdy-qrcode__mask">
              {status === 'loading' ? (
                <span className="zdy-qrcode__status">
                  <Icon type="loading" size={24} spin />
                  <span>二维码生成中</span>
                </span>
              ) : (
                <span className="zdy-qrcode__status">
                  <span>二维码已过期</span>
                  {onRefresh && (
                    <button
                      type="button"
                      className="zdy-qrcode__refresh"
                      onClick={onRefresh}
                    >
                      刷新
                    </button>
                  )}
                </span>
              )}
            </div>
          )}
        </>
      ) : (
        <span className="zdy-qrcode__empty">二维码内容无效</span>
      )}
    </div>
  );
};

export default QRCode;
