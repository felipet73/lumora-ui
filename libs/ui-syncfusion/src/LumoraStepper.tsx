import { StepDirective, StepperComponent, StepsDirective } from '@syncfusion/ej2-react-navigations';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraStepperStep = {
  id: string;
  label: string;
  description?: string;
  status?: 'NotStarted' | 'InProgress' | 'Completed';
  disabled?: boolean;
  isValid?: boolean | null;
};

export type LumoraStepperProps = LumoraSyncfusionBaseProps & {
  steps: LumoraStepperStep[];
  orientation?: 'horizontal' | 'vertical';
  onStepClick?: (id: string) => void;
};

export function LumoraStepper({
  className,
  title = 'LumoraStepper',
  subtitle,
  style,
  id,
  variant = 'panel',
  steps,
  orientation = 'horizontal',
  onStepClick
}: LumoraStepperProps) {
  initSyncfusion();

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <StepperComponent
          className="e-control e-stepper lu-syncfusion-stepper"
          orientation={(orientation === 'vertical' ? 'Vertical' : 'Horizontal') as any}
          stepClick={(args: unknown) => {
            const index = (args as { stepIndex?: number; activeStep?: number }).stepIndex ?? (args as { activeStep?: number }).activeStep;
            if (typeof index === 'number' && steps[index]) {
              onStepClick?.(steps[index].id);
            }
          }}
        >
          <StepsDirective>
            {steps.map((step) => (
              <StepDirective
                key={step.id}
                text={step.label}
                label={step.description}
                status={step.status as any}
                disabled={step.disabled}
                isValid={step.isValid as any}
              />
            ))}
          </StepsDirective>
        </StepperComponent>
      </div>
    </div>
  );
}
