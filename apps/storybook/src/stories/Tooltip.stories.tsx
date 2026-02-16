import { Button, Tooltip } from '@lumora/ui-react';

export function TooltipStories() {
  return (
    <Tooltip content="Tooltip via Radix primitive">
      <Button variant="accent">Tooltip target</Button>
    </Tooltip>
  );
}