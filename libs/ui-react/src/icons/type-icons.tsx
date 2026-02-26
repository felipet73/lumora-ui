import {
  Box,
  Camera,
  CircleHelp,
  Folder,
  FolderTree,
  Layers,
  Lightbulb,
  Palette,
  SquareStack,
  type LucideIcon
} from 'lucide-react';
import { getIfcLucideIcon } from './ifc-icons';
import type {
  IfcClass,
  IconSize,
  LumoraNodeKind,
  LumoraNodeType,
  LumoraTypeIconComponent,
  LumoraTypeIconProps
} from './types';
import { ICON_SIZES } from './config';

const TYPE_ICON_MAP: Record<LumoraNodeType, LucideIcon> = {
  scene: Layers,
  group: FolderTree,
  mesh: Box,
  light: Lightbulb,
  camera: Camera,
  material: Palette,
  folder: Folder,
  unknown: CircleHelp
};

const KIND_ICON_MAP: Record<LumoraNodeKind, LucideIcon> = {
  scene: Layers,
  group: FolderTree,
  folder: Folder,
  element: Box,
  class: SquareStack,
  system: FolderTree,
  layer: Layers,
  unknown: CircleHelp
};

export function normalizeNodeType(type: string): LumoraNodeType {
  const key = type.toLowerCase();

  if (key.includes('scene')) return 'scene';
  if (key.includes('group')) return 'group';
  if (key.includes('mesh')) return 'mesh';
  if (key.includes('light')) return 'light';
  if (key.includes('camera')) return 'camera';
  if (key.includes('material')) return 'material';
  if (key.includes('folder')) return 'folder';
  return 'unknown';
}

export function getTypeIcon(type: LumoraNodeType): LumoraTypeIconComponent {
  const Icon = TYPE_ICON_MAP[type] ?? TYPE_ICON_MAP.unknown;

  return ({ size, className }: LumoraTypeIconProps) => {
    const px = size ?? ICON_SIZES.sm;
    return <Icon size={px} className={['lu-icon', className].filter(Boolean).join(' ')} aria-hidden="true" />;
  };
}

export function getKindIcon(kind: LumoraNodeKind): LumoraTypeIconComponent {
  const Icon = KIND_ICON_MAP[kind] ?? KIND_ICON_MAP.unknown;

  return ({ size, className }: LumoraTypeIconProps) => {
    const px = size ?? ICON_SIZES.sm;
    return <Icon size={px} className={['lu-icon', className].filter(Boolean).join(' ')} aria-hidden="true" />;
  };
}

export function getIfcClassIcon(ifcClass?: IfcClass): LumoraTypeIconComponent {
  const Icon = getIfcLucideIcon(ifcClass);

  return ({ size, className }: LumoraTypeIconProps) => {
    const px = size ?? ICON_SIZES.sm;
    return <Icon size={px} className={['lu-icon', className].filter(Boolean).join(' ')} aria-hidden="true" />;
  };
}

export function TypeIcon({
  type,
  kind,
  ifcClass,
  size = 'sm',
  className,
  selected = false
}: {
  type?: LumoraNodeType | string;
  kind?: LumoraNodeKind | string;
  ifcClass?: IfcClass;
  size?: IconSize;
  className?: string;
  selected?: boolean;
}) {
  let Icon: LumoraTypeIconComponent;
  if (kind) {
    const normalizedKind = String(kind).toLowerCase() as LumoraNodeKind;
    if (normalizedKind === 'element') {
      Icon = getIfcClassIcon(ifcClass);
    } else {
      Icon = getKindIcon(normalizedKind);
    }
  } else {
    const normalized = typeof type === 'string' ? normalizeNodeType(type) : (type ?? 'unknown');
    Icon = getTypeIcon(normalized);
  }
  const px = ICON_SIZES[size];

  return <Icon size={px} className={['lu-icon', selected ? 'is-selected' : '', className].filter(Boolean).join(' ')} />;
}

export type { LumoraTypeIconProps };
