import { Button, IconButton } from '@lumora/ui-react';

export function ButtonStories() {
  return (
    <>
      <Button>Default</Button>
      <Button variant="accent">Accent</Button>
      <IconButton icon={<span>⚙</span>} label="Settings" />
    </>
  );
}