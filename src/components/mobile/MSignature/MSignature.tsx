import { forwardRef, useImperativeHandle } from 'react';
import classNames from 'classnames';
import MButton from '../MButton/MButton';
import { useSignature } from '../../internal/Signature/useSignature';
import type { SignatureHandle } from '../../internal/Signature/types';
import type { MSignatureProps } from './types';

import './MSignature.less';

const MSignature = forwardRef<SignatureHandle, MSignatureProps>(({
  value,
  defaultValue,
  width = 320,
  height = 180,
  penColor = '#000000',
  penWidth = 3,
  backgroundColor = '#ffffff',
  disabled = false,
  readOnly = false,
  showClear = true,
  clearText = '清空重签',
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
        'zdy-mobile-signature',
        {'zdy-mobile-signature--disabled': disabled},
        className
      )}
      style={style}
    >
      <div className="zdy-mobile-signature__canvas-wrap">
        <canvas
          ref={canvasRef}
          className={classNames('zdy-mobile-signature__canvas', {
            'zdy-mobile-signature__canvas--drawing': isDrawing,
          })}
          aria-label={ariaLabel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        />
        {!hasContent && placeholder && (
          <span className="zdy-mobile-signature__placeholder">{placeholder}</span>
        )}
      </div>
      {showClear && (
        <MButton
          className="zdy-mobile-signature__clear"
          disabled={blocked || !hasContent}
          onClick={clear}
        >
          {clearText}
        </MButton>
      )}
    </div>
  );
});

MSignature.displayName = 'MSignature';
export default MSignature;
