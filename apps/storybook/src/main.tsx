import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@lumora/tokens/themes.css';
import '@lumora/styles/base.css';
import '@lumora/ui-react/styles.css';
import '@lumora/ui-syncfusion/syncfusion-overrides.css';
import { initSyncfusion } from '@lumora/ui-syncfusion';
import { type ThemeName } from '@lumora/ui-react';
import { setTheme, THEMES } from '@lumora/tokens';
import { AllStories } from './stories/AllStories';
import './page.css';

initSyncfusion({ licenseKey: import.meta.env.VITE_SYNCFUSION_LICENSE });

function App() {
  const [theme, setThemeState] = useState<ThemeName>('dark');

  useEffect(() => {
    setTheme(theme, document.documentElement);
  }, [theme]);

  return (
    <main className="story-shell">
      <header className="lu-card story-header">
        <h1>UI React Stories</h1>
        <label className="story-theme-picker">
          Theme preview
          <select
            className="lu-input-base lu-focus"
            value={theme}
            onChange={(e) => setThemeState(e.target.value as ThemeName)}
          >
            {THEMES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </header>

      <section className="lu-card story-theme-card">
        <header className="story-theme-header">
          <h2>Theme preview: {theme}</h2>
          <p>Themes disponibles: {THEMES.join(', ')}</p>
        </header>
        <AllStories theme={theme} />
      </section>

      <p className="story-subtitle">El selector aplica `data-theme` en `html` en runtime.</p>
    </main>
  );
}

const root = createRoot(document.getElementById('app') as HTMLElement);
root.render(<App />);
