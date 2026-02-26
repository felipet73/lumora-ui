import type { LocalNode, StandardNode, StandardSystem } from './types';

export const STANDARD_CLASSIFICATION_SEED: StandardNode[] = [
  { id: 'mf-03', system: 'MasterFormat', code: '03', name_en: 'Concrete', name_es: 'Hormigon', level: 1 },
  {
    id: 'mf-03-30-00',
    system: 'MasterFormat',
    code: '03 30 00',
    name_en: 'Cast-in-Place Concrete',
    name_es: 'Hormigon colado en sitio',
    parentId: 'mf-03',
    level: 2
  },
  {
    id: 'mf-03-31-00',
    system: 'MasterFormat',
    code: '03 31 00',
    name_en: 'Structural Concrete',
    name_es: 'Hormigon estructural',
    parentId: 'mf-03-30-00',
    level: 3
  },
  {
    id: 'mf-03-31-13',
    system: 'MasterFormat',
    code: '03 31 13',
    name_en: 'Heavyweight Structural Concrete',
    name_es: 'Hormigon estructural pesado',
    parentId: 'mf-03-31-00',
    level: 4
  },
  { id: 'mf-04', system: 'MasterFormat', code: '04', name_en: 'Masonry', name_es: 'Mamposteria', level: 1 },
  { id: 'mf-05', system: 'MasterFormat', code: '05', name_en: 'Metals', name_es: 'Metales', level: 1 },
  { id: 'mf-06', system: 'MasterFormat', code: '06', name_en: 'Wood, Plastics, and Composites', name_es: 'Madera, plasticos y compuestos', level: 1 },
  { id: 'mf-07', system: 'MasterFormat', code: '07', name_en: 'Thermal and Moisture Protection', name_es: 'Proteccion termica y humedad', level: 1 },
  { id: 'mf-08', system: 'MasterFormat', code: '08', name_en: 'Openings', name_es: 'Aberturas', level: 1 },
  { id: 'mf-09', system: 'MasterFormat', code: '09', name_en: 'Finishes', name_es: 'Acabados', level: 1 },
  { id: 'mf-22', system: 'MasterFormat', code: '22', name_en: 'Plumbing', name_es: 'Plomeria', level: 1 },
  { id: 'mf-23', system: 'MasterFormat', code: '23', name_en: 'HVAC', name_es: 'HVAC', level: 1 },
  { id: 'mf-26', system: 'MasterFormat', code: '26', name_en: 'Electrical', name_es: 'Electrico', level: 1 },
  { id: 'mf-31', system: 'MasterFormat', code: '31', name_en: 'Earthwork', name_es: 'Movimiento de tierras', level: 1 },
  { id: 'mf-32', system: 'MasterFormat', code: '32', name_en: 'Exterior Improvements', name_es: 'Obras exteriores', level: 1 },
  { id: 'mf-33', system: 'MasterFormat', code: '33', name_en: 'Utilities', name_es: 'Servicios', level: 1 },
  { id: 'uf-A', system: 'UniFormat', code: 'A', name_en: 'Substructure', name_es: 'Subestructura', level: 1 },
  { id: 'uf-B', system: 'UniFormat', code: 'B', name_en: 'Shell', name_es: 'Envolvente', level: 1 },
  { id: 'uf-C', system: 'UniFormat', code: 'C', name_en: 'Interiors', name_es: 'Interiores', level: 1 },
  { id: 'oc-22', system: 'OmniClass', code: '22', name_en: 'Work Results', name_es: 'Resultados de trabajo', level: 1 }
];

const MF = 'MasterFormat' as StandardSystem;

export const ECUADOR_LOCAL_CLASSIFICATION_SEED: LocalNode[] = [
  { id: 'ec-viales', countryCode: 'EC', name: 'Viales', level: 1, order: 1, mapsTo: [{ system: MF, code: '31' }, { system: MF, code: '32' }] },
  { id: 'ec-viales-preliminares', countryCode: 'EC', name: 'Preliminares', parentId: 'ec-viales', level: 2, order: 1, mapsTo: [{ system: MF, code: '31' }] },
  { id: 'ec-viales-tierras', countryCode: 'EC', name: 'Movimiento de tierras', parentId: 'ec-viales', level: 2, order: 2, mapsTo: [{ system: MF, code: '31' }] },
  { id: 'ec-viales-drenaje', countryCode: 'EC', name: 'Drenaje', parentId: 'ec-viales', level: 2, order: 3, mapsTo: [{ system: MF, code: '33' }] },
  { id: 'ec-viales-pavimento', countryCode: 'EC', name: 'Pavimento', parentId: 'ec-viales', level: 2, order: 4, mapsTo: [{ system: MF, code: '32' }] },
  { id: 'ec-edificacion', countryCode: 'EC', name: 'Edificacion', level: 1, order: 2, mapsTo: [{ system: MF, code: '03' }, { system: MF, code: '04' }, { system: MF, code: '09' }] },
  { id: 'ec-edificacion-estructuras', countryCode: 'EC', name: 'Estructuras', parentId: 'ec-edificacion', level: 2, order: 1, mapsTo: [{ system: MF, code: '03' }] },
  { id: 'ec-edificacion-acabados', countryCode: 'EC', name: 'Acabados', parentId: 'ec-edificacion', level: 2, order: 2, mapsTo: [{ system: MF, code: '09' }] },
  { id: 'ec-edificacion-cerramientos', countryCode: 'EC', name: 'Cerramientos', parentId: 'ec-edificacion', level: 2, order: 3, mapsTo: [{ system: MF, code: '08' }] },
  { id: 'ec-hidrosanitarias', countryCode: 'EC', name: 'Hidrosanitarias', level: 1, order: 3, mapsTo: [{ system: MF, code: '22' }, { system: MF, code: '33' }] },
  { id: 'ec-electricas', countryCode: 'EC', name: 'Electricas', level: 1, order: 4, mapsTo: [{ system: MF, code: '26' }] },
  { id: 'ec-urbanizacion', countryCode: 'EC', name: 'Urbanizacion', level: 1, order: 5, mapsTo: [{ system: MF, code: '32' }, { system: MF, code: '33' }] }
];

