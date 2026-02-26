import type { ReactNode } from 'react';

export type Command = {
  id: string;
  title: string;
  subtitle?: string;
  keywords?: string[];
  icon?: ReactNode;
  run: () => void;
  group?: string;
};

export type CommandPaletteProps = {
  commands: Command[];
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  placeholder?: string;
};

export type RankedCommand = Command & { score: number };
