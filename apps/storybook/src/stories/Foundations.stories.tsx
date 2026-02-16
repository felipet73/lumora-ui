import { Input, Panel, type ThemeName } from '@lumora/ui-react';

const tokens = [
  '--bg',
  '--surface',
  '--surface2',
  '--border',
  '--text',
  '--text2',
  '--muted',
  '--accent',
  '--accent-strong',
  '--glow',
  '--glow-strong',
  '--focus',
  '--shadow'
];

export function FoundationsStory({ theme }: { theme: ThemeName }) {
  return (
    <Panel title={`Foundations - ${theme}`}>
      <div className="foundation-story-grid">
        <section className="foundation-token-list">
          {tokens.map((token) => (
            <div key={token} className="foundation-token-item">
              <span>{token}</span>
              <span className="foundation-token-chip" style={{ background: `var(${token})` }} />
            </div>
          ))}
        </section>

        <section className="foundation-samples">
          <article className="lu-card foundation-sample-card">
            <h4>.lu-card</h4>
            <p>Card tokenizada con border + glow.</p>
            <button className="lu-button-base lu-focus">.lu-focus button</button>
          </article>
          <Input label="Focus example" placeholder="Tab para focus-visible" />
        </section>
      </div>
    </Panel>
  );
}