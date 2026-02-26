import { useMemo, useState } from 'react';
import { Panel, TreeExplorer, type TreeExplorerNode } from '@lumora/ui-react';

type ExplorerTree = {
  nodesById: Record<string, TreeExplorerNode>;
  childrenById: Record<string, string[]>;
  rootIds: string[];
  expandedIds: string[];
};

type IfcElement = {
  elementId: string;
  name: string;
  ifcClass: string;
  ifcGuid: string;
  storeyId: 'storey-01' | 'storey-02';
};

const IFC_ELEMENTS: IfcElement[] = [
  { elementId: 'el-001', name: 'W-101', ifcClass: 'IfcWall', ifcGuid: '3nPf6nWf', storeyId: 'storey-01' },
  { elementId: 'el-002', name: 'D-101', ifcClass: 'IfcDoor', ifcGuid: '2xQmP9ab', storeyId: 'storey-01' },
  { elementId: 'el-003', name: 'WIN-201', ifcClass: 'IfcWindow', ifcGuid: '4jKoL2mn', storeyId: 'storey-02' },
  { elementId: 'el-004', name: 'W-202', ifcClass: 'IfcWall', ifcGuid: '6rTsU8xy', storeyId: 'storey-02' }
];

function buildSpatialView(elements: IfcElement[]): ExplorerTree {
  const nodesById: Record<string, TreeExplorerNode> = {
    'spatial:project': { id: 'spatial:project', name: 'Project', kind: 'scene' },
    'spatial:building': { id: 'spatial:building', name: 'Building 01', kind: 'group', parentId: 'spatial:project' },
    'spatial:storey-01': { id: 'spatial:storey-01', name: 'Storey 01', kind: 'layer', parentId: 'spatial:building' },
    'spatial:storey-02': { id: 'spatial:storey-02', name: 'Storey 02', kind: 'layer', parentId: 'spatial:building' }
  };

  const childrenById: Record<string, string[]> = {
    'spatial:project': ['spatial:building'],
    'spatial:building': ['spatial:storey-01', 'spatial:storey-02'],
    'spatial:storey-01': [],
    'spatial:storey-02': []
  };

  elements.forEach((element) => {
    const nodeId = `spatial:${element.elementId}`;
    const parentId = `spatial:${element.storeyId}`;
    nodesById[nodeId] = {
      id: nodeId,
      elementId: element.elementId,
      name: element.name,
      kind: 'element',
      parentId,
      bim: {
        schema: 'IFC4',
        ifcClass: element.ifcClass,
        ifcGuid: element.ifcGuid,
        spatialPath: ['Project', 'Building 01', element.storeyId]
      }
    };
    childrenById[parentId].push(nodeId);
  });

  return {
    nodesById,
    childrenById,
    rootIds: ['spatial:project'],
    expandedIds: ['spatial:project', 'spatial:building', 'spatial:storey-01', 'spatial:storey-02']
  };
}

function buildClassView(elements: IfcElement[]): ExplorerTree {
  const nodesById: Record<string, TreeExplorerNode> = {
    'class:root': { id: 'class:root', name: 'By Class', kind: 'folder' }
  };
  const childrenById: Record<string, string[]> = { 'class:root': [] };

  const classes = Array.from(new Set(elements.map((entry) => entry.ifcClass)));
  classes.forEach((ifcClass) => {
    const classNodeId = `class:${ifcClass}`;
    nodesById[classNodeId] = {
      id: classNodeId,
      name: ifcClass,
      kind: 'class',
      parentId: 'class:root',
      bim: { ifcClass }
    };
    childrenById[classNodeId] = [];
    childrenById['class:root'].push(classNodeId);

    elements
      .filter((entry) => entry.ifcClass === ifcClass)
      .forEach((entry) => {
        const elementNodeId = `class:${ifcClass}:${entry.elementId}`;
        nodesById[elementNodeId] = {
          id: elementNodeId,
          elementId: entry.elementId,
          name: entry.name,
          kind: 'element',
          parentId: classNodeId,
          bim: {
            schema: 'IFC4',
            ifcClass: entry.ifcClass,
            ifcGuid: entry.ifcGuid,
            spatialPath: ['Project', 'Building 01', entry.storeyId]
          }
        };
        childrenById[classNodeId].push(elementNodeId);
      });
  });

  return {
    nodesById,
    childrenById,
    rootIds: ['class:root'],
    expandedIds: ['class:root', ...classes.map((ifcClass) => `class:${ifcClass}`)]
  };
}

export function TreeExplorerIfcStory() {
  const spatialView = useMemo(() => buildSpatialView(IFC_ELEMENTS), []);
  const classView = useMemo(() => buildClassView(IFC_ELEMENTS), []);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [spatialExpandedIds, setSpatialExpandedIds] = useState<string[]>(spatialView.expandedIds);
  const [classExpandedIds, setClassExpandedIds] = useState<string[]>(classView.expandedIds);

  return (
    <div className="story-stack">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 10 }}>
        <Panel title="TreeExplorer/IFC Spatial">
          <TreeExplorer
            nodesById={spatialView.nodesById}
            childrenById={spatialView.childrenById}
            rootIds={spatialView.rootIds}
            expandedIds={spatialExpandedIds}
            selectedIds={selectedIds}
            onExpandedChange={setSpatialExpandedIds}
            onSelectedChange={setSelectedIds}
            renderRightSlot={(node) => (node.bim?.ifcClass ? <span className="lu-tag">{node.bim.ifcClass}</span> : null)}
          />
        </Panel>

        <Panel title="TreeExplorer/IFC ByClass">
          <TreeExplorer
            nodesById={classView.nodesById}
            childrenById={classView.childrenById}
            rootIds={classView.rootIds}
            expandedIds={classExpandedIds}
            selectedIds={selectedIds}
            onExpandedChange={setClassExpandedIds}
            onSelectedChange={setSelectedIds}
            renderRightSlot={(node) => (node.bim?.ifcClass ? <span className="lu-tag">{node.bim.ifcClass}</span> : null)}
          />
        </Panel>
      </div>

      <Panel title="IFC Selection (element IDs)">
        <code>{selectedIds.length > 0 ? selectedIds.join(', ') : 'No selection'}</code>
      </Panel>
    </div>
  );
}
