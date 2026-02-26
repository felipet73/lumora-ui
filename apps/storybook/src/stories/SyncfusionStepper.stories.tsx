import { useState } from 'react';
import { LumoraStepper } from '@lumora/ui-syncfusion';

export function SyncfusionStepperStory() {
  const [active, setActive] = useState<string>('scope');
  return (
    <LumoraStepper
      title="LumoraStepper"
      subtitle={`Syncfusion-backed stepper (clicked: ${active})`}
      steps={[
        { id: 'scope', label: 'Scope', description: 'Define', status: 'Completed', isValid: true },
        { id: 'estimate', label: 'Estimate', description: 'Costing', status: 'InProgress', isValid: null },
        { id: 'review', label: 'Review', description: 'Approve', status: 'NotStarted', isValid: false }
      ]}
      onStepClick={setActive}
    />
  );
}
