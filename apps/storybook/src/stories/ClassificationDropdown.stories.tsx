import { ClassificationTreeDropdown, type ClassificationFormat, type ClassificationValue } from '@lumora/ui-react';
import { useMemo, useState } from 'react';

const MASTER_FORMAT_NODES = [
  { id: 'mf-03', code: '03', name: 'Concrete', level: 1, hasChildren: true, iconCss: 'lu-ico lu-ico-folder', tags: ['division'] },
  {
    id: 'mf-03-30-00',
    code: '03 30 00',
    name: 'Cast-in-Place Concrete',
    parentId: 'mf-03',
    level: 2,
    hasChildren: true,
    iconCss: 'lu-ico lu-ico-folder',
    aliases: ['in-situ concrete']
  },
  {
    id: 'mf-03-31-00',
    code: '03 31 00',
    name: 'Structural Concrete',
    parentId: 'mf-03-30-00',
    level: 3,
    hasChildren: true,
    iconCss: 'lu-ico lu-ico-folder'
  },
  { id: 'mf-03-31-13', code: '03 31 13', name: 'Heavyweight Structural Concrete', parentId: 'mf-03-31-00', level: 4, iconCss: 'lu-ico lu-ico-leaf' },
  { id: 'mf-31', code: '31', name: 'Earthwork', level: 1, hasChildren: true, iconCss: 'lu-ico lu-ico-folder' },
  { id: 'mf-31-20-00', code: '31 20 00', name: 'Earth Moving', parentId: 'mf-31', level: 2, iconCss: 'lu-ico lu-ico-leaf' }
];

const ECUADOR_NODES = [
  { id: 'ec-viales', code: 'EC-VI', name: 'Viales', level: 1, hasChildren: true, iconCss: 'lu-ico lu-ico-folder', mapsTo: [{ system: 'MasterFormat', code: '31' }] },
  {
    id: 'ec-viales-tierras',
    code: 'EC-VI-01',
    name: 'Movimiento de tierras',
    parentId: 'ec-viales',
    level: 2,
    hasChildren: true,
    iconCss: 'lu-ico lu-ico-folder',
    mapsTo: [{ system: 'MasterFormat', code: '31 20 00' }]
  },
  { id: 'ec-viales-corte', code: 'EC-VI-01-01', name: 'Corte y desalojo', parentId: 'ec-viales-tierras', level: 3, iconCss: 'lu-ico lu-ico-leaf' },
  { id: 'ec-edificacion', code: 'EC-ED', name: 'Edificacion', level: 1, hasChildren: true, iconCss: 'lu-ico lu-ico-folder', mapsTo: [{ system: 'MasterFormat', code: '03' }] },
  { id: 'ec-edificacion-estructura', code: 'EC-ED-03', name: 'Estructuras', parentId: 'ec-edificacion', level: 2, iconCss: 'lu-ico lu-ico-leaf' }
];

export function ClassificationDropdownStory() {
  const formats = useMemo<ClassificationFormat[]>(
    () => [
      { id: 'MasterFormat', type: 'standard', label: 'MasterFormat', nodes: MASTER_FORMAT_NODES },
      { id: 'EC', type: 'custom', label: 'Ecuador Overlay', nodes: ECUADOR_NODES }
    ],
    []
  );

  const [activeFormatId, setActiveFormatId] = useState('MasterFormat');
  const [value, setValue] = useState<ClassificationValue | null>(null);

  return (
    <div className="story-stack">
      <ClassificationTreeDropdown
        formats={formats}
        activeFormatId={activeFormatId}
        onFormatChange={setActiveFormatId}
        value={value}
        onChange={setValue}
      />
      <pre className="story-debug">{JSON.stringify({ activeFormatId, value }, null, 2)}</pre>
    </div>
  );
}
