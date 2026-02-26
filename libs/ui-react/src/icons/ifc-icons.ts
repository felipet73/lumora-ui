import {
  AppWindow,
  Box,
  Camera,
  CircleHelp,
  DoorOpen,
  Folder,
  Layers,
  Lightbulb,
  Palette,
  RectangleHorizontal,
  SquareStack,
  Wrench,
  type LucideIcon
} from 'lucide-react';
import type { IfcClass } from './types';

const GENERIC_IFC_ICON: LucideIcon = Box;

const IFC_EXACT_ICON_MAP: Record<string, LucideIcon> = {
  ifcwall: RectangleHorizontal,
  ifcdoor: DoorOpen,
  ifcwindow: AppWindow,
  ifcslab: Layers,
  ifcbeam: RectangleHorizontal,
  ifccolumn: RectangleHorizontal,
  ifcspace: Folder,
  ifcstair: Layers,
  ifcroof: Layers,
  ifccurtainwall: RectangleHorizontal,
  ifcrailing: SquareStack,
  ifcfooting: Layers,
  ifcpile: RectangleHorizontal,
  ifcfurnishingelement: Palette,
  ifcequipmentelement: Wrench,
  ifcflowterminal: Lightbulb,
  ifcbuildingelementproxy: Box,
  ifcopeningelement: DoorOpen,
  ifcplate: RectangleHorizontal,
  ifcannotation: Camera
};

const IFC_PREFIX_ICON_MAP: Array<[RegExp, LucideIcon]> = [
  [/^ifcflow/, Layers],
  [/^ifcpipesegment/, Layers],
  [/^ifcduct/, Layers],
  [/^ifccable/, Layers],
  [/^ifcdistribution/, Layers],
  [/^ifcbuildingelement/, Box]
];

export function normalizeIfcClass(ifcClass?: IfcClass): string | undefined {
  if (!ifcClass) {
    return undefined;
  }
  return ifcClass
    .trim()
    .toLowerCase()
    .replace(/standardcase$/, '')
    .replace(/type$/, '');
}

export function getIfcLucideIcon(ifcClass?: IfcClass): LucideIcon {
  const key = normalizeIfcClass(ifcClass);
  if (!key) {
    return GENERIC_IFC_ICON;
  }
  if (IFC_EXACT_ICON_MAP[key]) {
    return IFC_EXACT_ICON_MAP[key];
  }
  for (const [matcher, icon] of IFC_PREFIX_ICON_MAP) {
    if (matcher.test(key)) {
      return icon;
    }
  }
  return GENERIC_IFC_ICON;
}

export function getUnknownIfcIcon(): LucideIcon {
  return CircleHelp;
}
