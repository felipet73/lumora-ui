import type { CSSProperties } from 'react';

export type ClassificationFormatType = 'standard' | 'custom';

export type ClassificationNode = {
  id: string;
  code?: string;
  name: string;
  parentId?: string;
  level: number;
  hasChildren?: boolean;
  iconCss?: string;
  mapsTo?: { system: string; code: string }[];
  tags?: string[];
  aliases?: string[];
};

export type ClassificationFormat = {
  id: string;
  type: ClassificationFormatType;
  label: string;
  nodes: ClassificationNode[];
};

export type ClassificationValue =
  | { formatId: string; nodeId: string }
  | { formatId: string; system: string; code: string; nodeId?: string };

export type ClassificationTreeDropdownProps = {
  formats: ClassificationFormat[];
  activeFormatId?: string;
  onFormatChange?: (formatId: string) => void;
  value?: ClassificationValue | null;
  onChange?: (value: ClassificationValue) => void;
  getNodePath?: (nodeId: string, format: ClassificationFormat) => string[];
  searchEnabled?: boolean;
  debounceMs?: number;
  className?: string;
  style?: CSSProperties;
  placeholder?: string;
};

export type ClassificationSearchResult = {
  nodeId: string;
  score: number;
  path: string[];
};
