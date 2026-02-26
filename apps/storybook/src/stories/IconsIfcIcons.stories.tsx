import { TypeIcon } from '@lumora/ui-react';

const IFC_CLASSES = [
  'IfcWall',
  'IfcDoor',
  'IfcWindow',
  'IfcSlab',
  'IfcBeam',
  'IfcColumn',
  'IfcSpace',
  'IfcStair',
  'IfcRoof',
  'IfcCurtainWall',
  'IfcRailing',
  'IfcFooting',
  'IfcPile',
  'IfcFurnishingElement',
  'IfcFlowTerminal',
  'IfcFlowSegment',
  'IfcPipeSegment',
  'IfcDuctSegment',
  'IfcCableCarrierSegment',
  'IfcDistributionElement',
  'IfcUnknownCustom'
] as const;

export function IconsIfcIconsStory() {
  return (
    <div className="story-stack">
      {IFC_CLASSES.map((ifcClass) => (
        <div
          key={ifcClass}
          style={{
            display: 'grid',
            gridTemplateColumns: '170px repeat(3, auto)',
            gap: '12px',
            alignItems: 'center'
          }}
        >
          <strong style={{ color: 'var(--text)' }}>{ifcClass}</strong>
          <TypeIcon kind="element" ifcClass={ifcClass} size="xs" />
          <TypeIcon kind="element" ifcClass={ifcClass} size="sm" />
          <TypeIcon kind="element" ifcClass={ifcClass} size="md" />
        </div>
      ))}
    </div>
  );
}
