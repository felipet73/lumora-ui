import { DiagramComponent } from '@syncfusion/ej2-react-diagrams';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

export type LumoraDiagramNode = {
  id: string;
  offsetX?: number;
  offsetY?: number;
  width?: number;
  height?: number;
  annotations?: Array<{ content: string }>;
  style?: Record<string, unknown>;
  shape?: Record<string, unknown>;
};

export type LumoraDiagramConnector = {
  id: string;
  sourceID: string;
  targetID: string;
  type?: string;
};

export type LumoraDiagramProps = LumoraSyncfusionBaseProps & {
  height?: number | string;
  width?: number | string;
  nodes?: LumoraDiagramNode[];
  connectors?: LumoraDiagramConnector[];
  onSelectionChange?: (selection: unknown) => void;
};

const DEFAULT_NODES: LumoraDiagramNode[] = [
  { id: 'n1', offsetX: 120, offsetY: 100, width: 120, height: 56, annotations: [{ content: 'Start' }] },
  { id: 'n2', offsetX: 340, offsetY: 100, width: 140, height: 56, annotations: [{ content: 'Process' }] },
  { id: 'n3', offsetX: 560, offsetY: 100, width: 120, height: 56, annotations: [{ content: 'End' }] }
];

const DEFAULT_CONNECTORS: LumoraDiagramConnector[] = [
  { id: 'c1', sourceID: 'n1', targetID: 'n2' },
  { id: 'c2', sourceID: 'n2', targetID: 'n3' }
];

export function LumoraDiagram({
  className,
  title = 'LumoraDiagram',
  subtitle,
  style,
  id,
  variant = 'panel',
  height = '100%',
  width = '100%',
  nodes = DEFAULT_NODES,
  connectors = DEFAULT_CONNECTORS,
  onSelectionChange
}: LumoraDiagramProps) {
  initSyncfusion();

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <DiagramComponent
          className="e-control e-diagram lu-syncfusion-diagram"
          width={String(width)}
          height={String(height)}
          nodes={nodes as any}
          connectors={connectors as any}
          selectionChange={(args: unknown) => onSelectionChange?.(args)}
        />
      </div>
    </div>
  );
}
