import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { escapeHtml } from '../lib/html.js';

const root = new URL('../', import.meta.url);
const source = (path) => new URL(path, root);
const dist = source('dist/');
const layout = await readFile(source('templates/base.html'), 'utf8');
const pages = JSON.parse(await readFile(source('templates/pages.json'), 'utf8'));

await rm(dist, { recursive: true, force: true });
await mkdir(dist);
await cp(source('static/'), new URL('static/', dist), { recursive: true });
for (const file of ['favicon.ico', 'sitemap.xml', 'robots.txt']) {
  await cp(source('static/' + file), new URL(file, dist));
}

for (const [pathname, page] of Object.entries(pages)) {
  const values = {
    TITLE: escapeHtml(page.title),
    DESCRIPTION: escapeHtml(page.description),
    CANONICAL: escapeHtml('https://soluto.in' + pathname),
    CONTENT: await readFile(source('templates/' + page.template), 'utf8'),
  };
  const html = layout.replace(/\[\[(TITLE|DESCRIPTION|CANONICAL|CONTENT)\]\]/g, (_, key) => values[key]);
  await writeFile(new URL(pathname === '/' ? 'index.html' : pathname.slice(1) + '.html', dist), html);
}
