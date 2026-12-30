import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// Keep the initial HTML and interactive page on the same React components.
const server = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false },
  esbuild: { jsx: 'automatic' },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const markup = renderToString(createElement(App));
  const page = await readFile('dist/index.html', 'utf8');
  const root = '<div id="root"></div>';
  if (!page.includes(root)) throw new Error('Missing app root in built HTML');
  await writeFile(
    'dist/index.html',
    page.replace(root, () => `<div id="root">${markup}</div>`),
  );
} finally {
  await server.close();
}
