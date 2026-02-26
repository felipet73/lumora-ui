import { Panel } from '@lumora/ui-react';
import { ButtonStories } from './Button.stories';
import { ClassificationDropdownStory } from './ClassificationDropdown.stories';
import { CommandsCommandPaletteStory } from './CommandsCommandPalette.stories';
import { FoundationsStory } from './Foundations.stories';
import { FoundationsStatesStory } from './FoundationsStates.stories';
import { IconsIfcIconsStory } from './IconsIfcIcons.stories';
import { IconsTypeIconsStory } from './IconsTypeIcons.stories';
import { InputStories } from './Input.stories';
import { LayoutStories } from './Layout.stories';
import { ListRowStories } from './ListRow.stories';
import { NavFloatingGlassNavBarCollaboratorsStory } from './NavFloatingGlassNavBarCollaborators.stories';
import { NavFloatingGlassNavBarStory } from './NavFloatingGlassNavBar.stories';
import { NavFloatingGlassNavBarAvatarStatesStory } from './NavFloatingGlassNavBarAvatarStates.stories';
import { NavFloatingGlassNavBarTabsStory } from './NavFloatingGlassNavBarTabs.stories';
import { NavFloatingGlassNavBarProfileMenuStory } from './NavFloatingGlassNavBarProfileMenu.stories';
import { NavFloatingGlassNavBarToolbarStory } from './NavFloatingGlassNavBarToolbar.stories';
import { PanelsFloatingPanelStory } from './PanelsFloatingPanel.stories';
import { PanelsFloatingPanelCollapsedStory } from './PanelsFloatingPanelCollapsed.stories';
import { PanelsFloatingPanelModalStory } from './PanelsFloatingPanelModal.stories';
import { PanelsFloatingPanelTabsListStory } from './PanelsFloatingPanelTabsList.stories';
import { PanelsFloatingPanelGridMockStory } from './PanelsFloatingPanelGridMock.stories';
import { PanelsFloatingPanelResizableStory } from './PanelsFloatingPanelResizable.stories';
import { PanelsFloatingPanelDockingStory } from './PanelsFloatingPanelDocking.stories';
import { PanelsFloatingPanelPersistStory } from './PanelsFloatingPanelPersist.stories';
import { PanelsFloatingPanelMultiStory } from './PanelsFloatingPanelMulti.stories';
import { PanelsFloatingPanelStackingStory } from './PanelsFloatingPanelStacking.stories';
import { PanelsFloatingPanelSnappingStory } from './PanelsFloatingPanelSnapping.stories';
import { PanelsMinimizationBarStory } from './PanelsMinimizationBar.stories';
import { PanelsLayoutManagerStory } from './PanelsLayoutManager.stories';
import { SyncfusionCalendarStory } from './SyncfusionCalendar.stories';
import { SyncfusionDiagramStory } from './SyncfusionDiagram.stories';
import { SyncfusionDocumentEditorReadOnlyStory, SyncfusionDocumentEditorStory } from './SyncfusionDocumentEditor.stories';
import {
  SyncfusionChartColumnStory,
  SyncfusionChartDashboardPackStory,
  SyncfusionChartDonutStory,
  SyncfusionChartLineStory,
  SyncfusionChartStackedColumnStory
} from './SyncfusionChart.stories';
import {
  SyncfusionGridAggregatesStory,
  SyncfusionGridCellEditorsStory,
  SyncfusionGridContextMenuStory,
  SyncfusionGridIconsAndBadgesStory,
  SyncfusionGridStory
} from './SyncfusionGrid.stories';
import { SyncfusionPdfViewerMinimalStory, SyncfusionPdfViewerStory } from './SyncfusionPdfViewer.stories';
import {
  SyncfusionRichTextEditorInPanelStory,
  SyncfusionRichTextEditorMinimalStory,
  SyncfusionRichTextEditorReadOnlyStory,
  SyncfusionRichTextEditorStory
} from './SyncfusionRichTextEditor.stories';
import { SyncfusionKanbanStory, SyncfusionKanbanSwimlaneStory } from './SyncfusionKanban.stories';
import {
  SyncfusionLumoraDropDownTreeHeaderSlotStory,
  SyncfusionLumoraDropDownTreeStory
} from './SyncfusionLumoraDropDownTree.stories';
import {
  SyncfusionSchedulerAgendaStory,
  SyncfusionSchedulerCustomEventTemplateStory,
  SyncfusionSchedulerStory
} from './SyncfusionScheduler.stories';
import { SyncfusionGanttStory } from './SyncfusionGantt.stories';
import { SyncfusionTreeGridStory } from './SyncfusionTreeGrid.stories';
import { SyncfusionSpreadsheetStory } from './SyncfusionSpreadsheet.stories';
import { SyncfusionSignatureStory } from './SyncfusionSignature.stories';
import { SyncfusionStepperStory } from './SyncfusionStepper.stories';
import { TabsStories } from './Tabs.stories';
import { TreeExplorer50kStory } from './TreeExplorer50k.stories';
import { TreeExplorerDndProBimStory } from './TreeExplorerDnd.stories';
import { TreeExplorerIfcStory } from './TreeExplorerIfc.stories';
import { TreeExplorerPerformanceStory } from './TreeExplorerPerformance.stories';
import { TreeExplorerQuickActionsStory } from './TreeExplorerQuickActions.stories';
import { TreeExplorerScenePanelStory } from './TreeExplorerScenePanel.stories';
import { TreeExplorerSmallStory } from './TreeExplorerSmall.stories';
import { TooltipStories } from './Tooltip.stories';
import {
  ApuInspectorTreeBasicStory,
  ApuInspectorTreeExpandedGroupsStory,
  ApuInspectorTreeManyItemsStory,
  ApuWorkbenchStandardLocalStory
} from './ApuInspectorTree.stories';
import {
  ApuComponentsGridEQStory,
  ApuComponentsGridMATStory,
  ApuComponentsGridMOStory,
  ApuComponentsGridOTHStory,
  ApuComponentsGridSUBStory,
  ApuComponentsGridTRStory,
  ApuInspectorWithGridStory
} from './ApuComponentsGrid.stories';
import {
  ApuGridWithDnDStory,
  ApuResourceCatalogPanelStory,
  ApuResourcePickerInlineStory
} from './ApuResourcePicker.stories';

export function AllStories({ theme }: { theme: 'white' | 'dark' | 'dark-blue' | 'dark-green' }) {
  return (
    <div className="story-grid">
      <FoundationsStory theme={theme} />
      <FoundationsStatesStory />
      <Panel title="Buttons">
        <div className="story-stack">
          <ButtonStories />
          <TooltipStories />
        </div>
      </Panel>
      <Panel title="Inputs">
        <div className="story-stack">
          <InputStories />
        </div>
      </Panel>
      <Panel title="Tabs">
        <TabsStories />
      </Panel>
      <div className="story-grid-full">
        <Panel title="Commands/CommandPalette">
          <CommandsCommandPaletteStory />
        </Panel>
      </div>
      <Panel title="Layout + ListRow">
        <div className="story-stack">
          <LayoutStories />
          <ListRowStories />
        </div>
      </Panel>
      <div className="story-grid-full">
        <Panel title="Nav/FloatingGlassNavBar">
          <NavFloatingGlassNavBarStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Nav/FloatingGlassNavBar (many collaborators)">
          <NavFloatingGlassNavBarCollaboratorsStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Nav/FloatingGlassNavBar (toolbar overflow demo)">
          <NavFloatingGlassNavBarToolbarStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Nav/FloatingGlassNavBar (profile menu demo)">
          <NavFloatingGlassNavBarProfileMenuStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Nav/FloatingGlassNavBar (tabs liquid active demo)">
          <NavFloatingGlassNavBarTabsStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Nav/FloatingGlassNavBar (avatar states demo)">
          <NavFloatingGlassNavBarAvatarStatesStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/FloatingPanel (basic)">
          <PanelsFloatingPanelStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/FloatingPanel (collapsed)">
          <PanelsFloatingPanelCollapsedStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/FloatingPanel (modal)">
          <PanelsFloatingPanelModalStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/FloatingPanel (with tabs + list mock)">
          <PanelsFloatingPanelTabsListStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/FloatingPanel (with grid mock)">
          <PanelsFloatingPanelGridMockStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/FloatingPanel (resizable)">
          <PanelsFloatingPanelResizableStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/FloatingPanel (dock left/right/bottom)">
          <PanelsFloatingPanelDockingStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/FloatingPanel (persist layout)">
          <PanelsFloatingPanelPersistStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/FloatingPanel (multi-panels)">
          <PanelsFloatingPanelMultiStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/FloatingPanel (multi-panels stacking)">
          <PanelsFloatingPanelStackingStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/Snapping demo">
          <PanelsFloatingPanelSnappingStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/MinimizationBar demo">
          <PanelsMinimizationBarStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Panels/LayoutManager">
          <PanelsLayoutManagerStory />
        </Panel>
      </div>
      <Panel title="Icons/NodeKinds">
        <IconsTypeIconsStory />
      </Panel>
      <Panel title="Icons/IfcClasses">
        <IconsIfcIconsStory />
      </Panel>
      <div className="story-grid-full">
        <Panel title="Classification/Dropdown (Standard + Custom)">
          <ClassificationDropdownStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="Syncfusion Wrappers">
          <div className="story-stack">
            <SyncfusionGridStory />
            <SyncfusionGridIconsAndBadgesStory />
            <SyncfusionGridContextMenuStory />
            <SyncfusionGridCellEditorsStory />
            <SyncfusionGridAggregatesStory />
            <SyncfusionLumoraDropDownTreeStory />
            <SyncfusionLumoraDropDownTreeHeaderSlotStory />
            <SyncfusionKanbanStory />
            <SyncfusionKanbanSwimlaneStory />
            <SyncfusionCalendarStory />
            <SyncfusionChartLineStory />
            <SyncfusionChartColumnStory />
            <SyncfusionChartStackedColumnStory />
            <SyncfusionChartDonutStory />
            <SyncfusionChartDashboardPackStory />
            <SyncfusionSchedulerStory />
            <SyncfusionSchedulerAgendaStory />
            <SyncfusionSchedulerCustomEventTemplateStory />
            <SyncfusionGanttStory />
            <SyncfusionTreeGridStory />
            <SyncfusionSpreadsheetStory />
            <SyncfusionSignatureStory />
            <SyncfusionStepperStory />
            <SyncfusionDocumentEditorStory />
            <SyncfusionDocumentEditorReadOnlyStory />
            <SyncfusionPdfViewerStory />
            <SyncfusionPdfViewerMinimalStory />
            <SyncfusionRichTextEditorStory />
            <SyncfusionRichTextEditorMinimalStory />
            <SyncfusionRichTextEditorReadOnlyStory />
            <SyncfusionRichTextEditorInPanelStory />
            <SyncfusionDiagramStory />
          </div>
        </Panel>
      </div>
      <Panel title="TreeExplorer/50k">
        <TreeExplorer50kStory />
      </Panel>
      <Panel title="TreeExplorer/Performance">
        <TreeExplorerPerformanceStory />
      </Panel>
      <Panel title="TreeExplorer/Small">
        <TreeExplorerSmallStory />
      </Panel>
      <Panel title="TreeExplorer/DnD-ProBIM">
        <TreeExplorerDndProBimStory />
      </Panel>
      <Panel title="TreeExplorer/QuickActions">
        <TreeExplorerQuickActionsStory />
      </Panel>
      <Panel title="TreeExplorer/IFC">
        <TreeExplorerIfcStory />
      </Panel>
      <Panel title="TreeExplorer/ScenePanel">
        <TreeExplorerScenePanelStory />
      </Panel>
      <div className="story-grid-full">
        <Panel title="APU/ApuInspectorTree (basic)">
          <ApuInspectorTreeBasicStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="APU/ApuInspectorTree (many items 5k)">
          <ApuInspectorTreeManyItemsStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="APU/ApuInspectorTree (expanded groups)">
          <ApuInspectorTreeExpandedGroupsStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="APU/Workbench (Standard vs Local)">
          <ApuWorkbenchStandardLocalStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="APU/ComponentsGrid (MO/EQ/MAT/TR/SUB/OTH)">
          <div className="story-stack">
            <ApuComponentsGridMOStory />
            <ApuComponentsGridEQStory />
            <ApuComponentsGridMATStory />
            <ApuComponentsGridTRStory />
            <ApuComponentsGridSUBStory />
            <ApuComponentsGridOTHStory />
          </div>
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="APU/InspectorWithGrid demo">
          <ApuInspectorWithGridStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="APU/ResourcePickerInline (autocomplete-like)">
          <ApuResourcePickerInlineStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="APU/ResourceCatalogPanel (drag items)">
          <ApuResourceCatalogPanelStory />
        </Panel>
      </div>
      <div className="story-grid-full">
        <Panel title="APU/GridWithDnD (catalog + grid)">
          <ApuGridWithDnDStory />
        </Panel>
      </div>
    </div>
  );
}








