import type { PropsWithChildren, ReactNode } from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';

export type TooltipProps = PropsWithChildren<{
  content: ReactNode;
  delay?: number;
  side?: 'top' | 'right' | 'bottom' | 'left';
  portal?: boolean;
}>;

export function Tooltip({ content, children, delay = 300, side = 'top', portal = true }: TooltipProps) {
  const contentNode = (
    <TooltipPrimitive.Content className="lu-tooltip-content" sideOffset={8} side={side}>
      {content}
      <TooltipPrimitive.Arrow className="lu-tooltip-arrow" />
    </TooltipPrimitive.Content>
  );

  return (
    <TooltipPrimitive.Provider delayDuration={delay}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        {portal ? <TooltipPrimitive.Portal>{contentNode}</TooltipPrimitive.Portal> : contentNode}
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
