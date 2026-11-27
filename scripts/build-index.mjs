import { readdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const websites = new URL('websites/', root);
const readJson = async url => JSON.parse(await readFile(url, 'utf8'));
const dirs = (await readdir(websites, { withFileTypes: true })).filter(entry => entry.isDirectory());
const dns = { hosts: {}, aliases: {} };
const entries = [];
const sources = await Promise.all(dirs.map(async ({ name }) => [
  name, await readJson(new URL(name + '/site.json', websites))
]));

for (const [host, site] of sources) {
  const { name, category, language, accent, description, aliases = [], pages } = site;
  dns.hosts[host] = { name, category, language, accent, description, file: 'websites/' + host + '/site.json' };
  for (const alias of aliases) {
    if (Object.hasOwn(dns.aliases, alias) || sources.some(([name]) => name === alias)) {
      throw new Error('Duplicate domain: ' + alias);
    }
    dns.aliases[alias] = host;
  }

  entries.push({ host, title: name, body: description, aliases });
  const slugs = new Set();
  for (const { slug, title, body, sections = [], symbol, sv } of pages) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slugs.has(slug)) throw new Error('Invalid slug: ' + host + '/' + slug);
    slugs.add(slug);
    const passages = sections.map(([title, text]) => title + ' — ' + text);
    const keywords = [...aliases];
    if (symbol) keywords.push(symbol.id, symbol.reading, symbol.credit, (symbol.example || '').replace('{mark}', ' '));
    entries.push({ host, slug, title, body, ...(passages.length && { passages }), ...(keywords.length && { keywords }), ...(sv && { sv }) });
  }
}

for (const [host, { pages, links }] of sources) {
  for (const link of links) if (!dns.hosts[link]) throw new Error(host + ' links to unknown domain: ' + link);
  const slugs = new Set(pages.map(page => page.slug));
  for (const { symbol } of pages) {
    for (const slug of symbol?.related || []) if (!slugs.has(slug)) throw new Error(host + ' links to unknown symbol: ' + slug);
  }
}

await Promise.all([
  writeFile(new URL('dns.json', root), JSON.stringify(dns, null, 2) + '\n'),
  writeFile(new URL('search-index.json', root), JSON.stringify(entries, null, 2) + '\n')
]);
