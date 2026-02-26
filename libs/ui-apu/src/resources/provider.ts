import { MOCK_RESOURCES } from './mockResources';
import type { ResourceGroup, ResourceItem } from './types';

export interface ResourceProvider {
  search(
    group: ResourceGroup,
    query: string,
    limit: number,
    options?: { countryCode?: string; region?: string }
  ): Promise<ResourceItem[]>;
  getById(id: string): Promise<ResourceItem | null>;
}

export class InMemoryResourceProvider implements ResourceProvider {
  constructor(private readonly items: ResourceItem[] = MOCK_RESOURCES) {}

  async search(
    group: ResourceGroup,
    query: string,
    limit: number,
    options?: { countryCode?: string }
  ): Promise<ResourceItem[]> {
    const q = query.trim().toLowerCase();
    const filtered = this.items.filter((item) => {
      if (item.group !== group) return false;
      if (options?.countryCode && item.countryCode && item.countryCode !== options.countryCode) return false;
      if (!q) return true;
      const haystack = [item.code, item.name, ...(item.tags ?? [])].join(' ').toLowerCase();
      return haystack.includes(q);
    });
    return filtered.slice(0, limit);
  }

  async getById(id: string): Promise<ResourceItem | null> {
    return this.items.find((item) => item.id === id) ?? null;
  }
}

export class HttpResourceProvider implements ResourceProvider {
  async search(): Promise<ResourceItem[]> {
    throw new Error('HttpResourceProvider not implemented yet');
  }

  async getById(): Promise<ResourceItem | null> {
    throw new Error('HttpResourceProvider not implemented yet');
  }
}
