import type { CSSProperties } from 'react';

export type GroupKey = 'EQ' | 'MO' | 'MAT' | 'TR' | 'SUB' | 'OTH';
export type StandardSystem = 'MasterFormat' | 'UniFormat' | 'OmniClass';
export type ClassificationView = 'standard' | 'local';

export type ApuVersionSummary = {
  id: string;
  name: string;
  status: 'draft' | 'published';
  pu: number;
};

export type LineItem = {
  id: string;
  refId: string;
  name: string;
  unit: string;
  qty: number;
  unitCost: number;
  subtotal: number;
  meta?: Record<string, unknown>;
};

export type GroupData = {
  key: GroupKey;
  title: string;
  subtotal: number;
  lines: LineItem[];
};

export type ExpandedApuData = {
  groups: Record<GroupKey, GroupData>;
};

export type StandardNode = {
  id: string;
  system: StandardSystem;
  code: string;
  name_en: string;
  name_es?: string;
  parentId?: string;
  level: 1 | 2 | 3 | 4 | 5;
  tags?: string[];
};

export type LocalNode = {
  id: string;
  countryCode?: string;
  orgId?: string;
  name: string;
  parentId?: string;
  level: 1 | 2 | 3 | 4 | 5;
  order?: number;
  aliases?: string[];
  mapsTo?: Array<{ system: StandardSystem; code: string }>;
};

export type CountryContext = {
  countryCode: string;
  currency: string;
  unitSystem: string;
};

export type ApuItem = {
  id: string;
  name: string;
  unit: string;
  pu: number;
  versionId: string;
  versions: ApuVersionSummary[];
  expanded: ExpandedApuData;
  standardRefs?: Array<{ system: StandardSystem; code: string }>;
  localRefId?: string;
};

export type ApuInspectorTreeProps = {
  items: ApuItem[];
  country?: string;
  region?: string;
  currency?: string;
  countryContext?: CountryContext;
  sourceMode?: 'catalog' | 'budget' | 'resources';
  onSourceModeChange?: (mode: 'catalog' | 'budget' | 'resources') => void;
  classificationView?: ClassificationView;
  onClassificationViewChange?: (view: ClassificationView) => void;
  standardNodes?: StandardNode[];
  localNodes?: LocalNode[];
  expandedApuIds?: string[];
  onExpandedApuIdsChange?: (ids: string[]) => void;
  onAddToBudget?: (apuId: string, versionId: string) => void;
  onCreateApu?: () => void;
  onDuplicateApu?: (apuId: string) => void;
  onVersionApu?: (apuId: string) => void;
  className?: string;
  style?: CSSProperties;
};
