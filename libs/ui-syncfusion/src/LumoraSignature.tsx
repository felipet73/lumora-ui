import { useRef } from 'react';
import { SignatureComponent } from '@syncfusion/ej2-react-inputs';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraSignatureProps = LumoraSyncfusionBaseProps & {
  height?: number | string;
  width?: number | string;
  onChange?: (dataUrl: string) => void;
  onClear?: () => void;
};

export function LumoraSignature({
  className,
  title = 'LumoraSignature',
  subtitle,
  style,
  id,
  variant = 'panel',
  height = 180,
  width = '100%',
  onChange,
  onClear
}: LumoraSignatureProps) {
  initSyncfusion();
  const ref = useRef<any>(null);

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <div className="lu-signature-toolbar">
          <button
            type="button"
            className="e-btn lu-focus"
            onClick={() => {
              ref.current?.clear?.();
              onClear?.();
            }}
          >
            Clear
          </button>
        </div>
        <div
          className="lu-signature-shell"
          style={{
            height: typeof height === 'number' ? `${height}px` : String(height),
            width: typeof width === 'number' ? `${width}px` : String(width)
          }}
        >
          <SignatureComponent
            ref={ref}
            className="e-control e-signature lu-syncfusion-signature"
            change={() => {
              const dataUrl = ref.current?.getSignature?.('Png') ?? '';
              onChange?.(String(dataUrl));
            }}
          />
        </div>
      </div>
    </div>
  );
}
