export type ResourceGroup = 'MO' | 'EQ' | 'MAT' | 'TR' | 'OTH';

export type ResourceItem = {
  id: string;
  group: ResourceGroup;
  code?: string;
  name: string;
  unit: string;
  unitCost: number;
  currencyCode: string;
  tags?: string[];
  countryCode?: string;
  meta?: Record<string, unknown>;
};
