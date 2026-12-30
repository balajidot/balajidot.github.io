import { mkdir, readFile, writeFile } from 'node:fs/promises';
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
  const title = 'MeenMart ecosystem — Balaji R';
  const description =
    'How Balaji R built three mobile apps and two web apps for seafood ordering, store operations, delivery, marketing and accounts in Pulicat.';
  const project = page
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /(<meta\s+(?:name="description"|property="og:description")\s+content=")[^"]*"/g,
      `$1${description}"`,
    )
    .replace(/(property="og:title" content=")[^"]*"/, `$1${title}"`)
    .replaceAll('https://balajidot.github.io/"', 'https://balajidot.github.io/meenmart/"')
    .replace('balaji-profile.webp', 'meenmart-logo.webp')
    .replace(
      root,
      () => `<div id="root">${renderToString(createElement(App, { ecosystem: true }))}</div>`,
    );
  await mkdir('dist/meenmart', { recursive: true });
  await writeFile('dist/meenmart/index.html', project);
} finally {
  await server.close();
}
