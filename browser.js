import { HOME, SEARCH, dns, htmlLang, inputAddress, locale, loadSite, resolve, search, searchUrl, sites, urlFor } from './network.js?v=shellvail';
import { enhancements } from './services.js?v=shellvail';
import { shellvail } from './shellvail.js';

const japanese = {
  tabs: 'タブ', go: '開く', newTab: '新しいタブ', close: 'タブを閉じる', back: '戻る', forward: '進む', reload: '再読み込み',
  home: 'ホーム', address: 'アドレスまたは検索語を入力', mark: 'ブックマーク', menu: 'メニュー',
  history: '閲覧履歴', bookmarks: 'ブックマーク', settings: '設定', search: '検索',
  web: 'ウェブ', all: 'すべて', language: '言語', category: 'カテゴリ', results: '件の検索結果',
  noResults: '一致するページがありません。', shortcuts: 'よく使うサイト', searchPlaceholder: '恒宮紗でウェブを検索', searchHelp: '検索の使い方',
  satellite: '衛星リンク接続中', clear: '履歴を消去', remove: '削除', empty: 'まだ項目がありません。',
  error: 'ページを開けません', dnsError: 'このドメインの登録がありません。',
  pageError: 'このアドレスに対応するページが見つかりません。', visit: 'サイトのトップへ',
  related: '関連サイト', articles: '掲載内容', appearance: '外観', light: 'ライト', dark: 'ダーク',
  system: '端末に合わせる', restore: '前回のタブを復元', domains: 'ドメイン', provider: '標準検索',
  ringView: '携帯通信環で表示', desktopView: '通常表示に戻す', loading: '読み込み中…', loadError: '読み込みに失敗しました。再読み込みしてください。',
  openNew: '新しいタブで開く', fallback: 'メニューの翻訳がない箇所は日本語で表示されます。'
};
const english = {
  tabs: 'Tabs', go: 'Go', newTab: 'New tab', close: 'Close tab', back: 'Back', forward: 'Forward', reload: 'Reload',
  home: 'Home', address: 'Search or enter an address', mark: 'Bookmark', menu: 'Menu', history: 'History',
  bookmarks: 'Bookmarks', settings: 'Settings', search: 'Search', web: 'Web', all: 'All',
  language: 'Language', category: 'Category', results: 'search results', noResults: 'No matching pages.',
  shortcuts: 'Quick links', searchPlaceholder: 'Search the web with Hengonsha', searchHelp: 'Search help', satellite: 'Satellite link active', clear: 'Clear history',
  remove: 'Remove', empty: 'No items yet.', error: 'This page could not be opened',
  dnsError: 'This domain is not registered.', pageError: 'There is no page at this address.',
  visit: 'Go to site home', related: 'Related sites', articles: 'Publications', appearance: 'Appearance',
  light: 'Light', dark: 'Dark', system: 'Match device', restore: 'Restore previous tabs',
  ringView: 'Communication ring view', desktopView: 'Return to browser view', loading: 'Loading…', loadError: 'This page could not be loaded. Try reloading.',
  domains: 'Domains', provider: 'Default search', openNew: 'Open in new tab',
  fallback: 'Menus without a translation are displayed in Japanese.'
};
const strings = { jp: japanese, en: english, ch: { search: '索世' }, sv: shellvail };
const key = 'diijang.session.v1';
const defaults = { language: 'jp', theme: 'light', restore: true, device: 'desktop' };
let saved = {};
try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch { /* Storage is optional. */ }
const settings = { ...defaults, ...saved.settings };
const launchParams = new URLSearchParams(location.search);
const initialView = launchParams.get('view');
document.body.dataset.ringSize = launchParams.get('size') === 'small' ? 'small' : 'regular';
document.body.dataset.ringScale = launchParams.get('scale') === '1' ? 'native' : 'preview';
if (['desktop', 'ring'].includes(initialView)) settings.device = initialView;
if (new URLSearchParams(location.search).get('lang') === 'sv') settings.language = 'sv';
if (!Object.hasOwn(locale, settings.language)) settings.language = defaults.language;
const makeTab = (address = HOME) => ({ entries: [address], cursor: 0 });
let tabs = settings.restore && saved.tabs?.length ? saved.tabs : [makeTab()];
let current = Math.min(saved.current || 0, tabs.length - 1);
let history = saved.history || [];
const bookmarks = saved.bookmarks || [];
const screen = document.querySelector('#screen');
const address = document.querySelector('#address');
const suggestions = document.querySelector('#suggestions');
const menu = document.querySelector('#menu');
const devicePanel = document.querySelector('#device-panel');
const deviceSearch = document.querySelector('#device-search');
const deviceControls = document.querySelector('#device-controls');
const addressForm = document.querySelector('#address-form');
const tabStrip = document.querySelector('.tab-strip');
let selected = -1;
let cleanup = null;
let renderVersion = 0;

const t = name => strings[settings.language][name] ?? japanese[name];
const svLang = htmlLang.sv;
const localTitle = entry => settings.language === 'sv' ? entry.sv?.title || entry.title : entry.title;
const activeUrl = () => tabs[current].entries[tabs[current].cursor];
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const anchor = (url, text, classes = '') => '<a class="' + classes + '" href="#' + encodeURIComponent(url) + '" data-url="' + esc(url) + '">' + text + '</a>';

function persist() {
  try {
    localStorage.setItem(key, JSON.stringify({ settings, tabs, current, history, bookmarks }));
  } catch { /* The current session still works when storage is disabled. */ }
}

function titleFor(url) {
  const { special, site, page, query, missing } = resolve(url);
  if (special) return t(({ [HOME]: 'newTab', 'diijang://history': 'history', 'diijang://bookmarks': 'bookmarks', 'diijang://settings': 'settings' })[special] || 'error');
  return missing || !site ? '404' : (page && localTitle(page)) || (query && site.host === 'hengonsha.ch' ? query + ' · 恒宮紗' : site.name);
}

function record(url) {
  if (url.startsWith('diijang://') || history[0]?.url === url) return;
  history = [{ url, at: Date.now() }, ...history].slice(0, 250);
}

function navigate(url, { newTab = false, background = false } = {}) {
  if (newTab) {
    tabs.push(makeTab(url));
    if (!background) current = tabs.length - 1;
  } else {
    const tab = tabs[current];
    if (activeUrl() !== url) {
      tab.entries.splice(tab.cursor + 1, Infinity, url);
      tab.cursor++;
    }
  }
  record(url);
  if (background) {
    drawTabs();
    persist();
    return;
  }
  render();
  screen.focus();
}

function step(direction) {
  const tab = tabs[current];
  const cursor = tab.cursor + direction;
  if (cursor < 0 || cursor >= tab.entries.length) return;
  tab.cursor = cursor;
  record(activeUrl());
  render();
  screen.focus();
}

function openHash() {
  if (!location.hash) return;
  try {
    const url = decodeURIComponent(location.hash.slice(1));
    if (/^(https?:\/\/|diijang:\/\/)/.test(url)) {
      navigate(inputAddress(url));
    }
  } catch { /* Ignore malformed fragments. */ }
}

function drawTabs() {
  document.querySelector('#tabs').innerHTML = tabs.map((tab, index) => {
    const url = tab.entries[tab.cursor];
    const { site } = resolve(url);
    return '<div class="tab ' + (index === current ? 'active' : '') + '">' +
      '<button type="button" data-switch="' + index + '" aria-pressed="' + (index === current) + '" title="' + esc(titleFor(url)) + '">' +
      '<span class="tab-dot" style="--dot:' + (site?.accent || '#6857db') + '"></span><span>' + esc(titleFor(url)) + '</span></button>' +
      '<button type="button" class="tab-close" data-close="' + index + '" aria-label="' + esc(t('close')) + '">×</button></div>';
  }).join('');
}

function searchForm(value = '', filters = '') {
  const placeholder = esc(t('searchPlaceholder'));
  return '<form class="web-search" role="search"><div class="search-line"><span aria-hidden="true">⌕</span>' +
    '<input name="q" type="search" value="' + esc(value) + '" aria-label="' + esc(t('search')) + '" placeholder="' + placeholder + '" required>' +
    '<button type="submit">' + t('search') + '</button></div>' + filters + '</form>';
}

const quickHosts = ['press.sl', 'weather.sl', 'market.sl', 'post.sl', 'lexicon.ch', 'monsanpas.sl'];
const quickMarks = ['▤', '☀', '◈', '✉', '文', 'M'];
const domainNames = {
  ov: 'ONVA', sl: settings => settings.language === 'en' ? 'Waon Jinkoku' : '和温陣国',
  jp: settings => settings.language === 'en' ? 'Japan' : '日本',
  ch: settings => settings.language === 'en' ? 'Chiuchin' : '中国（家年）',
  com: settings => settings.language === 'en' ? 'Commercial' : '商業',
  org: settings => settings.language === 'en' ? 'Organisations' : '組織',
  net: settings => settings.language === 'en' ? 'Networks' : 'ネットワーク',
  usso: 'USSO', wac: 'WAC'
};

function homePage() {
  return '<div class="home-shell"><section class="home-hero">' +
    '<div class="home-copy"><div class="maker">MONSANPAS <span>·</span> 大紗機山</div><h1>Diijang<span>.</span></h1>' +
    '<p class="brand-reading">' + (settings.language === 'en' ? 'Diijang' : 'ディーヤング') + ' <span>／</span> 学日 <span>·</span> dhí ján</p>' +
    searchForm() + '<button class="ring-home-search" id="ring-home-search" type="button">' + esc(t('search')) +
    '</button><div class="search-provider">' + anchor(SEARCH, '恒宮紗 <span>HENGONSHA</span>') + '</div></div>' +
    '<div class="orbital" aria-hidden="true"><div class="globe"></div><div class="orbit one"></div><div class="orbit two"></div><div class="orbit three"></div><span class="star star-one"></span><span class="star star-two"></span><span class="star star-three"></span></div>' +
    '</section><section class="quick-section"><h2>' + t('shortcuts') + '</h2><div class="quick-grid">' +
    quickHosts.map((host, index) => {
      const site = dns.get(host);
      return anchor(urlFor(host), '<i style="--tile:' + site.accent + '" aria-hidden="true">' + quickMarks[index] + '</i><strong>' + esc(site.name) + '</strong><small>' + host + '</small>');
    }).join('') + '</div></section></div>';
}

function filter(name, choices, selected) {
  return '<label>' + t(name) + '<select name="' + name + '"><option value="">' + t('all') + '</option>' +
    choices.map(([value, caption]) => '<option value="' + esc(value) + '"' + (selected === value ? ' selected' : '') + '>' + esc(caption) + '</option>').join('') + '</select></label>';
}

function resultsPage(query) {
  const params = new URL(activeUrl()).searchParams;
  const language = params.get('language') || '';
  const category = params.get('category') || '';
  const choices = [...new Set(sites.map(site => site.category))].sort();
  const filters = '<div class="filters">' + filter('language', Object.entries(locale), language) +
    filter('category', choices.map(value => [value, value]), category) + '</div>';
  const results = query ? search(query, { language, category }) : [];
  return '<section class="search-page"><header><p>HENGONSHA · héi gòn shá</p><h1>恒宮紗</h1>' + searchForm(query || '', filters) +
    '</header><div class="search-results">' + (query ? '<p class="result-count">' + results.length + ' ' + t('results') + '</p>' +
    (results.length ? results.map(result => '<article lang="' + (result.site.language === 'en' ? 'en' : 'ja') + '"><small>' + esc(result.site.host) + ' · ' +
      esc(result.site.name) + '</small><h2>' + anchor(result.address, (settings.language === 'sv' && result.sv ? '<span lang="' + svLang + '">' + esc(localTitle(result)) + '</span>' : esc(result.title))) + '</h2><p' + (result.snippetLanguage === 'sv' ? ' lang="' + svLang + '"' : '') + '>' +
      esc(result.snippet) + '</p></article>').join('') : '<p>' + t('noResults') + '</p>') :
    '<div class="search-landing">' + anchor(urlFor('hengonsha.ch', 'about'), '恒宮紗 / Hengonsha') +
      anchor(urlFor('hengonsha.ch', 'help'), t('searchHelp')) + '</div>') + '</div></section>';
}

function symbolImage(page, classes = '', inline = false) {
  return '<img class="' + classes + '" src="' + esc(page.symbol.image) + '" alt="' +
    esc(page.title + (inline ? '' : 'の字形')) + '" referrerpolicy="no-referrer"' + (inline ? '' : ' loading="lazy"') + '>';
}

function symbolGallery(pages, heading) {
  return '<section class="symbol-gallery"><h2>' + heading + '</h2><div>' + pages.map(page =>
    anchor(urlFor('symbols.usso', page.slug), symbolImage(page) + '<span><small>' + esc(page.symbol.id) + '</small><strong>' +
      esc(page.title) + '</strong></span>')
  ).join('') + '</div></section>';
}

function symbolFigure(page, symbolPages) {
  const { id, reading, credit, example, related } = page.symbol;
  const [before, after] = example?.split('{mark}') || [];
  return '<figure class="symbol-plate">' + symbolImage(page) +
    '<figcaption>図版 · 架空疑問展 · ' + esc(id) + '</figcaption></figure>' +
    '<dl class="symbol-meta"><dt>読み</dt><dd>' + esc(reading) + '</dd><dt>考案</dt><dd>' + esc(credit) + '</dd></dl>' + articleBody(page) +
    (example ? '<section class="symbol-example"><h2>使用例</h2><blockquote>' + esc(before) +
      symbolImage(page, 'example-mark', true) + esc(after) + '</blockquote></section>' : '') +
    symbolGallery(symbolPages.filter(item => related.includes(item.slug)), '見比べる記号');
}

function articleBody(page) {
  if (!page?.sections?.length) return '';
  return '<div class="article-body">' + page.sections.map(([title, text]) =>
    '<section><h2>' + esc(title) + '</h2><p>' + esc(text) + '</p></section>'
  ).join('') + '</div>';
}

function sitePage(site, page, symbolPages) {
  const siteText = settings.language === 'sv' ? { ...japanese, ...shellvail } : site.language === 'en' ? english : japanese;
  const pageLang = site.language === 'en' ? 'en' : 'ja';
  const category = ({ 'ソフトウェア配布': 'Software', '研究': 'Research', '組織': 'Organisation', '時刻・暦': 'Time and calendar', 'ニュース': 'News', '企業': 'Company' })[site.category];
  const mastCategory = pageLang === 'en' ? category || site.category : site.category;
  const translated = settings.language === 'sv' && page?.sv;
  const title = page ? localTitle(page) : site.name;
  const translation = translated?.body
    ? '<p class="translated-summary" lang="' + svLang + '"><span lang="ja">シェルヴァイル語の要約</span> · ' +
      esc(translated.body) + '</p>' : '';
  const originalTitle = translated && title !== page.title ? '<p class="original-title">' + esc(page.title) + '</p>' : '';
  const cover = site.layout === 'weather' && (!page || page.slug === 'forecast')
    ? '<div class="weather-reading"><span aria-hidden="true">◔</span><div><strong>112.2 °M</strong><small>首都圏 · 11月28日 · WST±0</small></div></div>' : '';
  const ringButton = site.host === 'monsanpas.sl' && page?.slug === 'ring'
    ? '<button type="button" class="try-ring" id="try-ring">' + t('ringView') + '</button>' : '';
  const symbols = page?.symbol ? symbolFigure(page, symbolPages) :
    site.host === 'symbols.usso' && !page ? symbolGallery(symbolPages, '公開図版') :
    site.host === 'artist.ov' ? symbolGallery(symbolPages.filter(item => item.symbol.credit === '同一アート作家 R'), '記号百科の収録作品') : '';
  return '<div class="site layout-' + site.layout + '" style="--accent:' + site.accent + '" lang="' + pageLang + '">' +
    '<header class="site-mast"><span>' + esc(mastCategory) + '</span>' + anchor(urlFor(site.host), esc(site.name)) +
    '<span>' + site.host + '</span></header><div class="site-content"><section class="site-heading"><p class="site-date">2045</p>' +
    '<h1' + (translated ? ' lang="' + svLang + '"' : '') + '>' + esc(title) + '</h1>' +
    translation + originalTitle + '<p>' + esc(page?.body || site.description) + '</p>' + cover + '</section>' +
    '<div id="enhancement"></div>' + ringButton + (page?.symbol ? symbols : articleBody(page) + symbols) + '<section class="site-publications"><h2>' + siteText.articles + '</h2><div class="publications">' +
    site.pages.filter(entry => entry !== page && !entry.symbol && !entry.slug.startsWith('word-')).map(entry =>
      anchor(urlFor(site.host, entry.slug), '<strong>' + esc(entry.title) + '</strong><span>' + esc(entry.body) + '</span>')
    ).join('') + '</div></section><footer><h2>' + siteText.related + '</h2><div>' +
    site.links.map(host => anchor(urlFor(host), esc(dns.get(host).name))).join('') + '</div></footer></div></div>';
}

function itemList(items, kind) {
  const listing = items.map(({ url, at }, index) => '<li>' + anchor(url, '<strong>' + esc(titleFor(url)) + '</strong><small>' + esc(url) + '</small>') +
    (kind === 'bookmarks' ? '<button type="button" data-remove="' + index + '">' + t('remove') + '</button>' :
      '<time datetime="' + new Date(at).toISOString() + '">' + new Date(at).toLocaleString(settings.language === 'en' ? 'en' : 'ja') + '</time>') + '</li>').join('');
  return '<section class="internal"><h1>' + t(kind) + '</h1>' +
    (kind === 'history' && items.length ? '<button type="button" id="clear-history">' + t('clear') + '</button>' : '') +
    (listing ? '<ul>' + listing + '</ul>' : '<p>' + t('empty') + '</p>') + '</section>';
}

function settingsPage() {
  const options = (entries, selected) => Object.entries(entries).map(([value, caption]) =>
    '<option value="' + value + '"' + (value === selected ? ' selected' : '') + '>' + esc(caption) + '</option>').join('');
  return '<section class="internal"><h1>' + t('settings') + '</h1><form id="settings-form">' +
    '<label>' + t('language') + '<select name="language">' + options(locale, settings.language) + '</select></label>' +
    (['ch', 'sv'].includes(settings.language) ? '<p>' + t('fallback') + '</p>' : '') +
    '<label>' + t('appearance') + '<select name="theme">' + options({ light: t('light'), dark: t('dark'), system: t('system') }, settings.theme) + '</select></label>' +
    '<label><input type="checkbox" name="restore"' + (settings.restore ? ' checked' : '') + '> ' + t('restore') + '</label></form>' +
    '<p>' + t('provider') + ' · ' + anchor(SEARCH, '恒宮紗 / Hengonsha') + '</p><h2>' + t('domains') + '</h2><dl>' +
    Object.entries(domainNames).map(([domain, name]) => '<dt>.' + domain + '</dt><dd>' + (typeof name === 'function' ? name(settings) : name) + '</dd>').join('') +
    '</dl></section>';
}

function errorPage(url, site) {
  return '<section class="internal error"><p>' + (site ? 'HTTP' : 'DNS') + ' / 404</p><h1>' + t('error') + '</h1><p>' +
    t(site ? 'pageError' : 'dnsError') + '</p><code>' + esc(url) + '</code><p>' +
    (site ? anchor(urlFor(site.host), t('visit')) : anchor(HOME, t('home'))) + '</p></section>';
}

function updateMark(url) {
  const mark = document.querySelector('#mark');
  const marked = bookmarks.some(item => item.url === url);
  mark.textContent = marked ? '★' : '☆';
  mark.disabled = url.startsWith('diijang://');
  mark.setAttribute('aria-pressed', marked);
  const deviceMark = document.querySelector('#device-mark');
  deviceMark.disabled = mark.disabled;
  deviceMark.setAttribute('aria-pressed', marked);
}

function showDevicePanel(panel = '') {
  devicePanel.hidden = !panel;
  deviceSearch.hidden = panel !== 'search';
  deviceControls.hidden = panel !== 'menu';
  screen.hidden = Boolean(panel);
  document.querySelector('#device-panel-title').textContent = t(panel === 'search' ? 'search' : 'menu');
  document.querySelector('#device-menu').setAttribute('aria-expanded', panel === 'menu');
  document.querySelector('#device-address').setAttribute('aria-expanded', panel === 'search');
  if (panel === 'search') {
    devicePanel.scrollTop = 0;
    address.focus();
    address.select();
  } else if (panel === 'menu') {
    devicePanel.scrollTop = 0;
    deviceControls.querySelector('button:not(:disabled)').focus({ preventScroll: true });
  }
}

function applyDevice() {
  const ring = settings.device === 'ring';
  if (ring && addressForm.parentElement !== deviceSearch) {
    deviceSearch.append(addressForm);
    document.querySelector('#device-tabs').append(tabStrip);
  } else if (!ring && addressForm.parentElement === deviceSearch) {
    document.querySelector('#device-toggle').before(addressForm);
    document.querySelector('.chrome').prepend(tabStrip);
  }
  document.querySelector('#address-go').hidden = !ring;
  document.body.dataset.device = settings.device;
  document.querySelector('.device-status').hidden = !ring;
  document.querySelector('#device-dock').hidden = !ring;
  document.querySelector('#device-link').textContent = settings.language === 'en' ? 'Satellite' : '衛星回線';
  const toggle = document.querySelector('#device-toggle');
  toggle.dataset.label = ring ? 'desktopView' : 'ringView';
  toggle.setAttribute('aria-label', t(toggle.dataset.label));
  toggle.title = t(toggle.dataset.label);
  toggle.setAttribute('aria-pressed', ring);
}

async function render() {
  const version = ++renderVersion;
  cleanup?.();
  cleanup = null;
  hideSuggestions();
  const url = activeUrl();
  const { site, page, missing, query } = resolve(url);
  document.documentElement.lang = settings.language === 'sv' ? 'ja' : htmlLang[settings.language];
  document.documentElement.dataset.theme = settings.theme;
  applyDevice();
  showDevicePanel();
  document.querySelector('#device-title').textContent = url === HOME ? 'LUNADE' : titleFor(url);
  document.title = titleFor(url) + ' — Diijang';
  document.querySelectorAll('[data-label]').forEach(element => {
    const name = t(element.dataset.label);
    element.setAttribute('aria-label', name);
    element.title = name;
  });
  document.querySelectorAll('[data-text]').forEach(element => {
    element.textContent = t(element.dataset.text);
    element.lang = settings.language === 'sv' && Object.hasOwn(shellvail, element.dataset.text) ? svLang : '';
  });
  document.querySelector('#status').textContent = t('satellite') + ' · WST±0';
  address.placeholder = t('address');
  address.setAttribute('aria-label', t('address'));
  address.value = url === HOME ? '' : url;
  document.querySelector('#back').disabled = tabs[current].cursor === 0;
  document.querySelector('#forward').disabled = tabs[current].cursor === tabs[current].entries.length - 1;
  document.querySelector('#device-back').disabled = document.querySelector('#back').disabled;
  document.querySelector('#device-forward').disabled = document.querySelector('#forward').disabled;
  updateMark(url);
  drawTabs();
  const internal = {
    [HOME]: homePage, 'diijang://history': () => itemList(history, 'history'),
    'diijang://bookmarks': () => itemList(bookmarks, 'bookmarks'), 'diijang://settings': settingsPage
  };
  const hash = '#' + encodeURIComponent(url);
  if (location.hash !== hash) window.history.replaceState(null, '', location.pathname + location.search + hash);
  window.scrollTo(0, 0);
  screen.scrollTop = 0;
  persist();

  if (Object.hasOwn(internal, url)) screen.innerHTML = internal[url]();
  else if (!site || missing) screen.innerHTML = errorPage(url, site);
  else if (site.host === 'hengonsha.ch' && !page) screen.innerHTML = resultsPage(query);
  else {
    screen.setAttribute('aria-busy', 'true');
    screen.innerHTML = '<p class="page-loading" role="status">' + t('loading') + '</p>';
    try {
      const [fullSite, archive] = await Promise.all([
        loadSite(site),
        site.host === 'artist.ov' ? loadSite(dns.get('symbols.usso')).catch(() => null) : Promise.resolve(null)
      ]);
      if (version !== renderVersion) return;
      const fullPage = page ? fullSite.pages.find(entry => entry.slug === page.slug) : undefined;
      const symbolPages = (archive?.pages || fullSite.pages).filter(entry => entry.symbol);
      screen.innerHTML = page && !fullPage ? errorPage(url, site) : sitePage(fullSite, fullPage, symbolPages);
      const target = document.querySelector('#enhancement');
      if (target && Object.hasOwn(enhancements, site.host)) cleanup = enhancements[site.host](target, fullSite, fullPage);
    } catch {
      if (version !== renderVersion) return;
      screen.innerHTML = '<p class="page-loading" role="status">' + t('loadError') + '</p>';
    }
  }
  screen.removeAttribute('aria-busy');
}

function hideSuggestions() {
  suggestions.hidden = true;
  address.setAttribute('aria-expanded', 'false');
  address.removeAttribute('aria-activedescendant');
  selected = -1;
}

function showSuggestions() {
  const value = address.value.trim();
  if (!value || value === activeUrl()) return hideSuggestions();
  const matches = search(value, { limit: 5 });
  const choices = [{ address: inputAddress(value), title: value, hint: inputAddress(value).startsWith(SEARCH + '?') ? t('search') : t('visit') },
    ...matches.map(result => ({ address: result.address, title: localTitle(result), hint: result.site.host }))];
  suggestions.innerHTML = choices.map((choice, index) => '<div role="option" id="suggestion-' + index + '" aria-selected="false" data-choice="' +
    esc(choice.address) + '"><span>' + esc(choice.title) + '</span><small>' + esc(choice.hint) + '</small></div>').join('');
  selected = -1;
  suggestions.hidden = false;
  address.setAttribute('aria-expanded', 'true');
}

address.addEventListener('input', event => { if (!event.isComposing) showSuggestions(); });
address.addEventListener('compositionend', showSuggestions);
address.addEventListener('blur', hideSuggestions);
address.addEventListener('keydown', event => {
  if (event.isComposing) return;
  if (event.key === 'Escape' && settings.device === 'ring' && suggestions.hidden) {
    showDevicePanel();
    document.querySelector('#device-address').focus();
  }
  if (event.key === 'Escape' && !suggestions.hidden) {
    event.stopPropagation();
    hideSuggestions();
  }
  if (!['ArrowDown', 'ArrowUp'].includes(event.key) || suggestions.hidden) return;
  event.preventDefault();
  const items = [...suggestions.children];
  selected = selected < 0 ? (event.key === 'ArrowDown' ? 0 : items.length - 1) :
    (selected + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
  items.forEach((item, index) => item.setAttribute('aria-selected', index === selected));
  address.setAttribute('aria-activedescendant', items[selected].id);
});
suggestions.addEventListener('pointerdown', event => { if (event.target.closest('[data-choice]')) event.preventDefault(); });
suggestions.addEventListener('click', event => {
  const choice = event.target.closest('[data-choice]');
  if (choice) navigate(choice.dataset.choice);
});

document.querySelector('#address-form').addEventListener('submit', event => {
  event.preventDefault();
  navigate(selected >= 0 && !suggestions.hidden ? suggestions.children[selected].dataset.choice : inputAddress(address.value));
});

function submitSearch(form) {
  const values = new FormData(form);
  const query = values.get('q').trim();
  if (!query) return;
  const url = new URL(searchUrl(query));
  for (const field of ['language', 'category']) {
    if (values.get(field)) url.searchParams.set(field, values.get(field));
  }
  navigate(url.href);
}

screen.addEventListener('submit', event => {
  if (!event.target.matches('.web-search')) return;
  event.preventDefault();
  submitSearch(event.target);
});
screen.addEventListener('change', event => {
  if (event.target.closest('#settings-form')) {
    if (event.target.name === 'language' && new URLSearchParams(location.search).has('lang')) {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      window.history.replaceState(null, '', url);
    }
    settings[event.target.name] = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    const name = event.target.name;
    menu.open = false;
    render();
    if (name === 'language') screen.focus({ preventScroll: true });
    else document.querySelector('#settings-form [name="' + name + '"]').focus();
  }
});

function closeTab(index) {
  tabs.splice(index, 1);
  if (!tabs.length) tabs.push(makeTab());
  current = Math.min(current - Number(index < current), tabs.length - 1);
  render();
}

function changeDevice(view) {
  const scrollPosition = settings.device === 'ring' ? screen.scrollTop : window.scrollY;
  settings.device = view;
  const url = new URL(location.href);
  if (view === 'ring') url.searchParams.set('view', 'ring');
  else url.searchParams.delete('view');
  window.history.replaceState(null, '', url);
  applyDevice();
  showDevicePanel();
  if (view === 'ring') screen.scrollTop = scrollPosition;
  else window.scrollTo(0, scrollPosition);
  persist();
}

document.addEventListener('click', event => {
  const link = event.target.closest('[data-url]');
  if (link) {
    event.preventDefault();
    menu.open = false;
    navigate(link.dataset.url, { newTab: event.metaKey || event.ctrlKey || event.shiftKey, background: (event.metaKey || event.ctrlKey) && !event.shiftKey });
    return;
  }
  const button = event.target.closest('button');
  if (!button) {
    if (!event.target.closest('#menu')) menu.open = false;
    return;
  }
  if ('switch' in button.dataset) {
    current = Number(button.dataset.switch);
    render();
  }
  if ('close' in button.dataset) closeTab(Number(button.dataset.close));
  if ('remove' in button.dataset) {
    bookmarks.splice(Number(button.dataset.remove), 1);
    render();
  }
  const actions = {
    'new-tab': () => {
      navigate(HOME, { newTab: true });
      if (settings.device === 'ring') showDevicePanel('search');
      else address.focus();
    },
    'device-toggle': () => { changeDevice('ring'); document.querySelector('#device-address').focus(); },
    'try-ring': () => { changeDevice('ring'); document.querySelector('#device-address').focus(); },
    'device-desktop': () => { changeDevice('desktop'); document.querySelector('#device-toggle').focus(); },
    'device-address': () => showDevicePanel(deviceSearch.hidden ? 'search' : ''),
    'ring-home-search': () => showDevicePanel('search'),
    'device-menu': () => showDevicePanel(deviceControls.hidden ? 'menu' : ''),
    'device-back': () => step(-1),
    'device-forward': () => step(1),
    'device-reload': () => { render(); screen.focus(); },
    'device-mark': () => document.querySelector('#mark').click(),
    home: () => navigate(HOME), back: () => step(-1), forward: () => step(1), reload: render,
    'clear-history': () => { history = []; render(); },
    mark: () => {
      const url = activeUrl();
      const index = bookmarks.findIndex(item => item.url === url);
      if (index === -1) bookmarks.unshift({ url });
      else bookmarks.splice(index, 1);
      updateMark(url);
      persist();
    }
  };
  if (Object.hasOwn(actions, button.id)) actions[button.id]();
});
document.addEventListener('auxclick', event => {
  const link = event.target.closest('a[data-url]');
  if (event.button === 1 && link) {
    event.preventDefault();
    navigate(link.dataset.url, { newTab: true, background: true });
  }
});

document.addEventListener('keydown', event => {
  if (!(event.ctrlKey || event.metaKey) || event.altKey || event.isComposing) return;
  if (event.key.toLowerCase() === 'l') {
    event.preventDefault();
    if (settings.device === 'ring') showDevicePanel('search');
    else {
      address.focus();
      address.select();
    }
  }
});

window.addEventListener('hashchange', openHash);
if (location.hash && location.hash !== '#' + encodeURIComponent(activeUrl())) openHash();
render();
