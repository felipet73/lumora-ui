import {
  Camera,
  ChevronDown,
  Copy,
  FileText,
  Filter,
  Folder,
  FolderOpen,
  LayoutGrid,
  Lock,
  Plus,
  Tag,
  RotateCcw,
  Save,
  ScanEye,
  Search,
  Sparkles,
  Package,
  Truck,
  User,
  Wrench,
  Settings,
  Wand2,
  Minus,
  X
} from 'lucide-react';
import { cloneElement, isValidElement, type ReactNode } from 'react';
import { ICON_SIZES, ICON_STROKE_WIDTH } from './config';
import type { IconSize } from './types';

type LucideLike = (props: any) => JSX.Element;

export type UiIconName =
  | 'save'
  | 'snap'
  | 'create'
  | 'views'
  | 'filters'
  | 'isolation'
  | 'lock'
  | 'reset'
  | 'assist'
  | 'cleanup'
  | 'search'
  | 'minimize'
  | 'chevron-down'
  | 'close'
  | 'folder'
  | 'folder-open'
  | 'item'
  | 'tag'
  | 'version'
  | 'subpartida'
  | 'resource-mo'
  | 'resource-eq'
  | 'resource-mat'
  | 'resource-tr'
  | 'resource-oth';

const ICON_MAP: Record<UiIconName, any> = {
  save: Save,
  snap: Camera,
  create: Plus,
  views: LayoutGrid,
  filters: Filter,
  isolation: ScanEye,
  lock: Lock,
  reset: RotateCcw,
  assist: Sparkles,
  cleanup: Wand2,
  search: Search,
  minimize: Minus,
  'chevron-down': ChevronDown,
  close: X,
  folder: Folder,
  'folder-open': FolderOpen,
  item: FileText,
  tag: Tag,
  version: Copy,
  subpartida: LayoutGrid,
  'resource-mo': User,
  'resource-eq': Wrench,
  'resource-mat': Package,
  'resource-tr': Truck,
  'resource-oth': Settings
};

export function UiIcon({
  icon,
  size = 'sm',
  className,
  strokeWidth = ICON_STROKE_WIDTH
}: {
  icon: UiIconName | LucideLike | ReactNode;
  size?: IconSize | number;
  className?: string;
  strokeWidth?: number;
}) {
  const px = typeof size === 'number' ? size : ICON_SIZES[size];
  const classes = ['lu-icon', className].filter(Boolean).join(' ');

  if (typeof icon === 'string' && icon in ICON_MAP) {
    const IconComponent = ICON_MAP[icon as UiIconName];
    return <IconComponent size={px} className={classes} strokeWidth={strokeWidth} aria-hidden={true} />;
  }

  if (typeof icon === 'function') {
    const IconComponent = icon as any;
    return <IconComponent size={px} className={classes} strokeWidth={strokeWidth} aria-hidden={true} />;
  }

  if (isValidElement(icon)) {
    return cloneElement(icon, {
      size: px,
      className: [icon.props.className, classes].filter(Boolean).join(' '),
      strokeWidth,
      'aria-hidden': true as const
    });
  }

  return null;
}
