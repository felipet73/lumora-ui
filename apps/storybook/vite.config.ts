import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@lumora\/tokens$/, replacement: resolve(__dirname, '../../libs/tokens/src/index.ts') },
      { find: /^@lumora\/styles$/, replacement: resolve(__dirname, '../../libs/styles/src/index.ts') },
      { find: /^@lumora\/ui-react$/, replacement: resolve(__dirname, '../../libs/ui-react/src/index.ts') },
      {
        find: /^@lumora\/ui-react\/devtools\/mock-data$/,
        replacement: resolve(__dirname, '../../libs/ui-react/src/devtools/mock-data.ts')
      },
      { find: /^@lumora\/ui-syncfusion$/, replacement: resolve(__dirname, '../../libs/ui-syncfusion/src/index.ts') },
      { find: /^@lumora\/ui-apu$/, replacement: resolve(__dirname, '../../libs/ui-apu/src/index.ts') }
    ]
  }
});
