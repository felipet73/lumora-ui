import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@lumora/tokens/themes.css';
import '@lumora/styles/base.css';
import '@lumora/ui-react/styles.css';
import { ThemeProvider, type ThemeName } from '@lumora/ui-react';
import { THEMES } from '@lumora/tokens';
import { AllStories } from './stories/AllStories';
import './page.css';

function ThemeSection({ theme }: { theme: ThemeName }) {
  return (
    <ThemeProvider theme={theme}>
      <section className="lu-card story-theme-card">
        <header className="story-theme-header">
          <h2>{theme}</h2>
        </header>
        <AllStories />
      </section>
    </ThemeProvider>
  );
}

function App() {
  const [theme, setTheme] = useState<ThemeName>('dark');

  return (
    <main className="story-shell">
      <header className="lu-card story-header">
        <h1>UI React Stories</h1>
        <label className="story-theme-picker">
          Theme preview
          <select className="lu-input-base lu-focus" value={theme} onChange={(e) => setTheme(e.target.value as ThemeName)}>
            {THEMES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </header>

      <ThemeSection theme={theme} />

      <h2 className="story-subtitle">All themes snapshot</h2>
      {THEMES.map((name) => (
        <ThemeSection key={name} theme={name} />
      ))}
    </main>
  );
}

const root = createRoot(document.getElementById('app') as HTMLElement);
root.render(<App />);