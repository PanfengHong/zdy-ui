import { forwardRef, useImperativeHandle } from 'react';
import classNames from 'classnames';
import { useSignature } from '../../internal/Signature/useSignature';
import type { SignatureHandle } from '../../internal/Signature/types';
import type { BaseSignatureProps } from './types';

import './Signature.less';

const Signature = forwardRef<SignatureHandle, BaseSignatureProps>(({
  value,
  defaultValue,
  width = 600,
  height = 200,
  penColor = '#000000',
  penWidth = 2,
  backgroundColor = '#ffffff',
  disabled = false,
  readOnly = false,
  showClear = true,
  clearText = '清空',
  placeholder = '请在此处签名',
  onChange,
  onClear,
  className = '',
  style,
  'aria-label': ariaLabel = '签名画布',
}, ref) => {
  const {
    canvasRef,
    hasContent,
    isDrawing,
    clear,
    isEmpty,
    toDataURL,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
  } = useSignature({
    value,
    defaultValue,
    width,
    height,
    penColor,
    penWidth,
    backgroundColor,
    disabled,
    readOnly,
    onChange,
    onClear,
  });

  useImperativeHandle(ref, () => ({ clear, isEmpty, toDataURL }), [clear, isEmpty, toDataURL]);

  const blocked = disabled || readOnly;

  return (
    <div
      className={classNames(
        'zdy-signature',
        {'zdy-signature--disabled': disabled},
        {'zdy-signature--readonly': readOnly},
        className
      )}
      style={style}
    >
      <div className="zdy-signature__canvas-wrap">
        <canvas
          ref={canvasRef}
          className={classNames('zdy-signature__canvas', {
            'zdy-signature__canvas--drawing': isDrawing,
          })}
          aria-label={ariaLabel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        />
        {!hasContent && placeholder && (
          <span className="zdy-signature__placeholder">{placeholder}</span>
        )}
      </div>
      {showClear && (
        <div className="zdy-signature__toolbar">
          <button
            type="button"
            className="zdy-signature__clear"
            disabled={blocked || !hasContent}
            onClick={clear}
          >
            {clearText}
          </button>
        </div>
      )}
    </div>
  );
});

Signature.displayName = 'Signature';
export default Signature;
