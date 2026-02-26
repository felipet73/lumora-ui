import { Panel } from '@lumora/ui-react';

export function FoundationsStatesStory() {
  return (
    <Panel title="Foundations/States">
      <div className="story-stack">
        <div className="foundation-state-row">
          <span className="foundation-state-pill foundation-state-accent">Accent</span>
          <span className="foundation-state-pill foundation-state-danger">Danger</span>
        </div>
        <div className="foundation-state-row">
          <span className="foundation-state-glow foundation-state-glow-accent">Glow Accent</span>
          <span className="foundation-state-glow foundation-state-glow-danger">Glow Danger</span>
        </div>
      </div>
    </Panel>
  );
}
