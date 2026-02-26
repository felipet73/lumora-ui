import type { ResourceGroup, ResourceItem } from './types';

const RESOURCE_TEMPLATES: Record<ResourceGroup, Array<{ name: string; unit: string; baseCost: number; tags?: string[] }>> = {
  MO: [
    { name: 'Albanil', unit: 'hh', baseCost: 5.8, tags: ['oficial'] },
    { name: 'Maestro de obra', unit: 'hh', baseCost: 8.9, tags: ['supervision'] },
    { name: 'Ayudante general', unit: 'hh', baseCost: 4.5, tags: ['apoyo'] },
    { name: 'Electricista', unit: 'hh', baseCost: 7.2, tags: ['instalacion'] },
    { name: 'Soldador', unit: 'hh', baseCost: 7.9, tags: ['metal'] }
  ],
  EQ: [
    { name: 'Excavadora 120 HP', unit: 'h', baseCost: 42, tags: ['maquinaria'] },
    { name: 'Compactador vibratorio', unit: 'h', baseCost: 18, tags: ['compactacion'] },
    { name: 'Camion volquete 8m3', unit: 'h', baseCost: 28, tags: ['transporte'] },
    { name: 'Mezcladora de concreto', unit: 'h', baseCost: 9, tags: ['concreto'] },
    { name: 'Cortadora de piso', unit: 'h', baseCost: 13, tags: ['acabados'] }
  ],
  MAT: [
    { name: 'Cemento Portland', unit: 'saco', baseCost: 9.2, tags: ['concreto'] },
    { name: 'Arena lavada', unit: 'm3', baseCost: 18.4, tags: ['agregado'] },
    { name: 'Grava 3/4"', unit: 'm3', baseCost: 21.5, tags: ['agregado'] },
    { name: 'Acero de refuerzo fy4200', unit: 'kg', baseCost: 1.25, tags: ['estructura'] },
    { name: 'Bloque de hormigon 15x20x40', unit: 'u', baseCost: 0.78, tags: ['mamposteria'] }
  ],
  TR: [
    { name: 'Flete material petreo', unit: 'km', baseCost: 2.6, tags: ['flete'] },
    { name: 'Transporte de escombros', unit: 'viaje', baseCost: 38, tags: ['retiro'] },
    { name: 'Movilizacion liviana', unit: 'km', baseCost: 1.3, tags: ['movilizacion'] },
    { name: 'Peaje ruta interprovincial', unit: 'u', baseCost: 3.5, tags: ['peaje'] },
    { name: 'Transporte urbano de personal', unit: 'dia', baseCost: 12, tags: ['personal'] }
  ],
  OTH: [
    { name: 'Herramienta menor', unit: '%', baseCost: 2.5, tags: ['indirecto'] },
    { name: 'Seguridad industrial', unit: '%', baseCost: 1.8, tags: ['seguridad'] },
    { name: 'Limpieza final', unit: 'u', baseCost: 15, tags: ['cierre'] },
    { name: 'Ensayo de laboratorio', unit: 'u', baseCost: 35, tags: ['control calidad'] },
    { name: 'Administracion de frente', unit: '%', baseCost: 3.2, tags: ['indirecto'] }
  ]
};

function createItemsForGroup(group: ResourceGroup, countryCode = 'EC', currencyCode = 'USD'): ResourceItem[] {
  const templates = RESOURCE_TEMPLATES[group];
  const out: ResourceItem[] = [];
  for (let i = 0; i < 50; i += 1) {
    const t = templates[i % templates.length];
    const variance = 1 + ((i % 9) - 4) * 0.03;
    out.push({
      id: `${group}-${i + 1}`,
      group,
      code: `${group}-${String(i + 1).padStart(3, '0')}`,
      name: `${t.name} ${i >= templates.length ? `#${Math.floor(i / templates.length) + 1}` : ''}`.trim(),
      unit: t.unit,
      unitCost: Number((t.baseCost * variance).toFixed(2)),
      currencyCode,
      countryCode,
      tags: t.tags,
      meta: { seeded: true }
    });
  }
  return out;
}

export const MOCK_RESOURCES: ResourceItem[] = (['MO', 'EQ', 'MAT', 'TR', 'OTH'] as const).flatMap((group) =>
  createItemsForGroup(group)
);
