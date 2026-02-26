import { useState } from 'react';
import { LumoraSignature } from '@lumora/ui-syncfusion';

export function SyncfusionSignatureStory() {
  const [size, setSize] = useState<number>(0);
  return (
    <LumoraSignature
      title="LumoraSignature"
      subtitle={size ? `Signature data: ${size} chars` : 'Draw and clear'}
      onChange={(dataUrl) => setSize(dataUrl.length)}
      onClear={() => setSize(0)}
    />
  );
}
