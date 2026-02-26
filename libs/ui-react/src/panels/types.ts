import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode, RefObject } from 'react';

export type PanelPosition = {
  x: number;
  y: number;
};

export type PanelSize = {
  width: number;
  height: number;
};

export type PanelRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type PanelDock = 'free' | 'left' | 'right' | 'bottom';

export type ResizeHandle = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

export type PanelSnapTarget = 'panels' | 'viewport';

export type PanelSnapGuides = {
  vertical?: number;
  horizontal?: number;
};

export type PanelLayoutState = {
  position: PanelPosition;
  size: PanelSize;
  collapsed: boolean;
  dock: PanelDock;
  lastFreePosition?: PanelPosition;
  lastFreeSize?: PanelSize;
};

export type PanelLayout = {
  id: string;
  open: boolean;
  dock: PanelDock;
  collapsed: boolean;
  position: PanelPosition;
  size: PanelSize;
  zIndex: number;
  lastFreePosition?: PanelPosition;
  lastFreeSize?: PanelSize;
};

export type WorkspaceLayout = {
  name: string;
  updatedAt: string;
  panels: PanelLayout[];
};

export type FloatingPanelProps = {
  id: string;
  title: string;
  subtitle?: string;
  containerId?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  modal?: boolean;
  closeOnBackdrop?: boolean;
  defaultPosition?: PanelPosition;
  position?: PanelPosition;
  onPositionChange?: (position: PanelPosition) => void;
  collapsible?: boolean;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  minimized?: boolean;
  defaultMinimized?: boolean;
  onMinimizedChange?: (minimized: boolean) => void;
  resizable?: boolean;
  resizeHandles?: ResizeHandle[];
  defaultSize?: PanelSize;
  size?: PanelSize;
  onSizeChange?: (size: PanelSize) => void;
  dock?: PanelDock;
  defaultDock?: PanelDock;
  onDockChange?: (dock: PanelDock) => void;
  dockSize?: { width?: number; height?: number };
  snapThreshold?: number;
  snapEnabled?: boolean;
  snapDistance?: number;
  snapTargets?: PanelSnapTarget[];
  snapLines?: boolean;
  persist?: boolean;
  persistKey?: string;
  storage?: 'local' | 'session';
  width?: number | string;
  height?: number | string;
  minWidth?: number;
  minHeight?: number;
  rightHeaderSlot?: ReactNode;
  footer?: ReactNode;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export type UseDraggablePanelArgs = {
  id: string;
  open: boolean;
  panelRef: RefObject<HTMLDivElement | null>;
  boundsRef: RefObject<HTMLElement | null>;
  disabled?: boolean;
  position?: PanelPosition;
  defaultPosition: PanelPosition;
  onPositionChange?: (position: PanelPosition) => void;
  size?: PanelSize;
  snapEnabled: boolean;
  snapDistance: number;
  snapTargets: PanelSnapTarget[];
  findSnapPosition?: (args: {
    id: string;
    proposedRect: PanelRect;
    scope: string;
    bounds: { width: number; height: number };
    snapDistance: number;
    snapTargets: PanelSnapTarget[];
  }) => { rect: PanelRect; guides: PanelSnapGuides | null };
  onSnapGuidesChange?: (guides: PanelSnapGuides | null) => void;
  snapScope: string;
  onRectChange?: (rect: PanelRect) => void;
};

export type UseDraggablePanelResult = {
  position: PanelPosition;
  isDragging: boolean;
  onDragPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
  clampToBounds: () => void;
  setPosition: (position: PanelPosition) => void;
};

export type UseResizablePanelArgs = {
  id: string;
  open: boolean;
  panelRef: RefObject<HTMLDivElement | null>;
  boundsRef: RefObject<HTMLElement | null>;
  size?: PanelSize;
  defaultSize: PanelSize;
  minWidth: number;
  minHeight: number;
  disabled?: boolean;
  onSizeChange?: (size: PanelSize) => void;
  position: PanelPosition;
  onPositionChange?: (position: PanelPosition) => void;
  snapEnabled: boolean;
  snapDistance: number;
  snapTargets: PanelSnapTarget[];
  findSnapPosition?: (args: {
    id: string;
    proposedRect: PanelRect;
    scope: string;
    bounds: { width: number; height: number };
    snapDistance: number;
    snapTargets: PanelSnapTarget[];
  }) => { rect: PanelRect; guides: PanelSnapGuides | null };
  onSnapGuidesChange?: (guides: PanelSnapGuides | null) => void;
  snapScope: string;
  onRectChange?: (rect: PanelRect) => void;
};

export type UseResizablePanelResult = {
  size: PanelSize;
  isResizing: boolean;
  onResizePointerDown: (handle: ResizeHandle, event: ReactPointerEvent<HTMLElement>) => void;
  clampSizeToBounds: () => void;
  setSize: (size: PanelSize, position?: PanelPosition) => void;
};
