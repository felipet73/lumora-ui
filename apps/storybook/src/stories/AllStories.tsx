import { Panel } from '@lumora/ui-react';
import { ButtonStories } from './Button.stories';
import { FoundationsStory } from './Foundations.stories';
import { InputStories } from './Input.stories';
import { LayoutStories } from './Layout.stories';
import { ListRowStories } from './ListRow.stories';
import { SyncfusionGridStory } from './SyncfusionGrid.stories';
import { SyncfusionSchedulerStory } from './SyncfusionScheduler.stories';
import { TabsStories } from './Tabs.stories';
import { TreeExplorer50kStory } from './TreeExplorer50k.stories';
import { TreeExplorerScenePanelStory } from './TreeExplorerScenePanel.stories';
import { TooltipStories } from './Tooltip.stories';

export function AllStories({ theme }: { theme: 'white' | 'dark' | 'dark-blue' | 'dark-green' }) {
  return (
    <div className="story-grid">
      <FoundationsStory theme={theme} />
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
      <Panel title="Layout + ListRow">
        <div className="story-stack">
          <LayoutStories />
          <ListRowStories />
        </div>
      </Panel>
      <Panel title="Syncfusion Wrappers">
        <div className="story-stack">
          <SyncfusionGridStory />
          <SyncfusionSchedulerStory />
        </div>
      </Panel>
      <Panel title="TreeExplorer/50k">
        <TreeExplorer50kStory />
      </Panel>
      <Panel title="TreeExplorer/ScenePanel">
        <TreeExplorerScenePanelStory />
      </Panel>
    </div>
  );
}
