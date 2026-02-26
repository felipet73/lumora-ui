import type { ComponentType } from 'react';

export type LumoraNodeType = 'scene' | 'group' | 'mesh' | 'light' | 'camera' | 'material' | 'folder' | 'unknown';
export type LumoraNodeKind = 'scene' | 'group' | 'folder' | 'element' | 'class' | 'system' | 'layer' | 'unknown';
export type IfcClass = string;

export type IconSize = 'xs' | 'sm' | 'md';
export type LumoraIconSize = IconSize;

export type LumoraTypeIconProps = {
  size?: number;
  className?: string;
};

export type LumoraTypeIconComponent = ComponentType<LumoraTypeIconProps>;
