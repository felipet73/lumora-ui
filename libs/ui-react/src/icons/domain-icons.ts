import type { UiIconName } from './ui-icon';

export function getClassificationIconName(hasChildren: boolean, expanded = false): UiIconName {
  if (!hasChildren) {
    return 'tag';
  }
  return expanded ? 'folder-open' : 'folder';
}

export function getApuIconName(kind: 'apu' | 'version' | 'subpartida'): UiIconName {
  switch (kind) {
    case 'version':
      return 'version';
    case 'subpartida':
      return 'subpartida';
    default:
      return 'item';
  }
}

export function getResourceGroupIconName(group: string): UiIconName {
  switch (group) {
    case 'MO':
      return 'resource-mo';
    case 'EQ':
      return 'resource-eq';
    case 'MAT':
      return 'resource-mat';
    case 'TR':
      return 'resource-tr';
    case 'OTH':
      return 'resource-oth';
    default:
      return 'resource-mat';
  }
}
