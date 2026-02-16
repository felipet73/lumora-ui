import '@lumora/tokens/themes.css';
import '@lumora/styles/base.css';
import './page.css';
import { THEMES, getTheme, setTheme, type ThemeName } from '@lumora/tokens';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Missing #app container');
}

const rows = [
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

app.innerHTML = `
  <main class="foundation-shell">
    <header class="lu-card foundation-header">
      <h1>Lumora Foundations</h1>
      <div class="foundation-actions">
        <label for="theme-select">Theme</label>
        <select id="theme-select" class="lu-input-base lu-focus">
          ${THEMES.map((theme) => `<option value="${theme}">${theme}</option>`).join('')}
        </select>
      </div>
    </header>

    <section class="foundation-grid">
      <article class="lu-card foundation-card">
        <h2>Token Swatches</h2>
        <div class="token-list">
          ${rows
            .map(
              (token) => `
            <div class="token-item">
              <span>${token}</span>
              <span class="token-chip" style="background: var(${token});"></span>
            </div>
          `
            )
            .join('')}
        </div>
      </article>

      <article class="lu-card foundation-card">
        <h2>Component Primitives</h2>
        <div class="foundation-stack">
          <button class="lu-button-base lu-focus">Neutral button</button>
          <button class="lu-button-base lu-button-accent lu-focus">Accent button</button>
          <input class="lu-input-base lu-focus" placeholder="Input sample" />
          <span class="lu-tag">Tag tokenized</span>
        </div>
      </article>
    </section>
  </main>
`;

const select = document.querySelector<HTMLSelectElement>('#theme-select');
if (!select) throw new Error('Missing theme select');

select.value = getTheme();
select.addEventListener('change', () => {
  setTheme(select.value as ThemeName);
});