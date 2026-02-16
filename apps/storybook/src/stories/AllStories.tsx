import { Panel } from '@lumora/ui-react';
import { ButtonStories } from './Button.stories';
import { InputStories } from './Input.stories';
import { LayoutStories } from './Layout.stories';
import { ListRowStories } from './ListRow.stories';
import { TabsStories } from './Tabs.stories';
import { TooltipStories } from './Tooltip.stories';

export function AllStories() {
  return (
    <div className="story-grid">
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
    </div>
  );
}