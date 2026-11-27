async function readJson(path) {
  const response = await fetch(new URL(path, import.meta.url));
  if (!response.ok) throw new Error(path + ': ' + response.status);
  return response.json();
}

const [{ hosts, aliases }, entries] = await Promise.all([
  readJson('./dns.json'),
  readJson('./search-index.json?v=shellvail')
]);

export const sites = Object.entries(hosts).map(([host, site]) => ({ ...site, host }));
export const dns = new Map(sites.map(site => [site.host, site]));
const routes = new Map(sites.map(site => [site.host, new Map()]));
const loadedSites = new Map();

export function loadSite(site) {
  if (!loadedSites.has(site.host)) {
    const load = readJson(site.file).then(data => ({ ...data, host: site.host })).catch(error => {
      loadedSites.delete(site.host);
      throw error;
    });
    loadedSites.set(site.host, load);
  }
  return loadedSites.get(site.host);
}

export const locale = { jp: '日本語', en: 'English', ch: '家年語', sv: 'シェルヴァイル語' };
export const htmlLang = { jp: 'ja', en: 'en', ch: 'art-x-chiuchin', sv: 'art-x-shellvail' };
export const HOME = 'diijang://newtab';
export const SEARCH = 'https://hengonsha.ch/';
export const urlFor = (host, slug = '') => 'https://' + host + '/' + slug;
export const searchUrl = query => SEARCH + '?q=' + encodeURIComponent(query);

export function resolve(address) {
  if (address.startsWith('diijang://')) return { special: address };
  try {
    const url = new URL(address);
    if (!['https:', 'http:'].includes(url.protocol)) return {};
    const host = url.hostname.replace(/^www\./, '');
    const site = dns.get(aliases[host] || host);
    if (!site || url.username || url.password || url.port) return {};
    const path = url.pathname.replace(/\/$/, '').slice(1);
    const page = path && routes.get(site.host).get(path);
    return { site, page, missing: Boolean(path && !page), query: url.searchParams.get('q') };
  } catch {
    return {};
  }
}

export function inputAddress(input) {
  const value = input.trim();
  if (!value) return HOME;
  if (/^diijang:\/\/(newtab|history|bookmarks|settings)$/.test(value)) return value;
  if (!/^https?:\/\//i.test(value) && !/^[^\s/.]+(?:\.[^\s/.]+)+(?:[/?#]\S*)?$/u.test(value)) return searchUrl(value);
  try {
    return new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value).href;
  } catch {
    return searchUrl(value);
  }
}

export const index = entries.map(entry => {
  const site = dns.get(entry.host);
  if (entry.slug) routes.get(entry.host).set(entry.slug, entry);
  return { ...entry, site, address: urlFor(site.host, entry.slug) };
});

function normalize(value) {
  return value.normalize('NFKD').replace(/(\p{Script=Latin})\p{M}+/gu, '$1').normalize('NFC').toLocaleLowerCase().replace(/[’‘]/g, "'").trim();
}

const searchable = index.map(entry => {
  const heading = normalize(entry.title);
  const translatedHeading = normalize(entry.sv?.title || '');
  const passages = [entry.body, ...(entry.passages || [])].map(body => ({ body, language: '' }));
  if (entry.sv?.body) passages.push({ body: entry.sv.body, language: 'sv' });
  return {
    entry, heading, translatedHeading,
    passages: passages.map(passage => ({ ...passage, text: normalize(passage.body) })),
    text: normalize([entry.title, entry.sv?.title, ...passages.map(passage => passage.body), entry.site.name, entry.site.category, entry.address, ...(entry.keywords || []), ...(entry.aliases || [])].join(' '))
  };
});

export function search(query, { language = '', category = '', limit = Infinity } = {}) {
  const normalized = normalize(query);
  if (!normalized) return [];
  const terms = normalized.split(/\s+/);
  return searchable
    .filter(({ entry, text }) => (!language || entry.site.language === language || (language === 'sv' && entry.sv)) &&
      (!category || entry.site.category === category) && terms.every(term => text.includes(term)))
    .map(({ entry, heading, translatedHeading, text, passages }) => {
      const snippet = passages.find(passage => terms.every(term => passage.text.includes(term)));
      return {
        entry: { ...entry, snippet: snippet?.body || entry.body, snippetLanguage: snippet?.language || '' },
        score: ([heading, translatedHeading].includes(normalized) ? 100 : 0) +
          ([heading, translatedHeading].some(title => title.includes(normalized)) ? 25 : 0) +
          (text.includes(normalized) ? 8 : 0) + terms.filter(term => heading.includes(term) || translatedHeading.includes(term)).length
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => entry);
}
