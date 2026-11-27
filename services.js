import { lexicon } from './lexicon.js';
import { urlFor } from './network.js';

function save(key, value) {
  try { localStorage.setItem('diijang.' + key, value); } catch { /* Keep the page usable in private sessions. */ }
}

function load(key, fallback = '') {
  try { return localStorage.getItem('diijang.' + key) || fallback; } catch { return fallback; }
}

function converter(target, options, convert, initial) {
  target.innerHTML = '<form class="utility"><label>入力値 <input name="amount" type="number" step="any" value="' + initial +
    '" required></label><label>換算方向 <select name="direction">' + options.map((choice, index) =>
      '<option value="' + index + '">' + choice + '</option>').join('') + '</select></label><output aria-live="polite"></output></form>';
  const form = target.querySelector('form');
  const update = () => {
    form.querySelector('output').textContent = form.amount.value === '' ? '—' : convert(form.amount.valueAsNumber, Number(form.direction.value));
  };
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', update);
  update();
}

function dictionary(target, _site, page) {
  if (page) return;
  target.innerHTML = '<section class="utility dictionary"><label>見出しを絞る <input type="search" placeholder="学人 / dhí soú"></label><ul></ul></section>';
  const input = target.querySelector('input');
  const list = target.querySelector('ul');
  const normalize = text => text.normalize('NFD').replace(/(\p{Script=Latin})\p{M}+/gu, '$1').normalize('NFC').toLowerCase().trim();
  function update() {
    const query = normalize(input.value);
    list.replaceChildren();
    lexicon.forEach(([word, reading, meaning], index) => {
      if (!normalize([word, reading, meaning].join(' ')).includes(query)) return;
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.dataset.url = urlFor('lexicon.ch', 'word-' + (index + 1));
      link.href = '#' + encodeURIComponent(link.dataset.url);
      link.textContent = word;
      const pronunciation = document.createElement('span');
      pronunciation.textContent = reading;
      const gloss = document.createElement('span');
      gloss.textContent = meaning;
      row.append(link, pronunciation, gloss);
      list.append(row);
    });
    if (!list.children.length) {
      const row = document.createElement('li');
      row.textContent = '一致する語がありません。';
      list.append(row);
    }
  }
  input.addEventListener('input', update);
  update();
}

function mail(target, _site, page) {
  if (page) return;
  target.innerHTML = '<form class="utility draft"><h2>下書き</h2><label>件名 <input name="subject" maxlength="150"></label>' +
    '<label>本文 <textarea name="body" rows="4" maxlength="5000"></textarea></label><output aria-live="polite"></output></form>';
  const form = target.querySelector('form');
  form.elements.subject.value = load('mail.subject');
  form.elements.body.value = load('mail.body');
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', event => {
    save('mail.' + event.target.name, event.target.value);
    form.querySelector('output').textContent = '下書きを端末に保存しました';
  });
}

function shop(target, site, page) {
  if (!page) return;
  const price = Number(page.body.match(/^\d+/)?.[0]);
  if (!price) return;
  const key = 'basket.' + site.host + '.' + page.slug;
  let count = Number(load(key, '0'));
  target.innerHTML = '<div class="utility"><button type="button">かごに入れる</button><button type="button">1点取り消す</button><output aria-live="polite"></output></div>';
  const [add, remove] = target.querySelectorAll('button');
  const output = target.querySelector('output');
  function show() {
    output.textContent = count + '点 · ' + count * price + ' erias';
    remove.disabled = count === 0;
  }
  add.addEventListener('click', () => { save(key, String(++count)); show(); });
  remove.addEventListener('click', () => { if (count > 0) save(key, String(--count)); show(); });
  show();
}

function social(target, site, page) {
  if (!page) return;
  const key = 'reaction.' + site.host + '.' + page.slug;
  target.innerHTML = '<div class="utility"><button type="button" aria-pressed="false">♡ いいね</button></div>';
  const button = target.querySelector('button');
  function show(added) {
    button.setAttribute('aria-pressed', String(added));
    button.textContent = added ? '♥ いいね済み' : '♡ いいね';
  }
  show(load(key) === '1');
  button.addEventListener('click', () => {
    const added = button.getAttribute('aria-pressed') !== 'true';
    save(key, added ? '1' : '0');
    show(added);
  });
}

function audioPreview(target, _site, page) {
  if (!page) return;
  target.innerHTML = '<div class="utility media-player"><button type="button">▶ 試聴</button><output aria-live="polite">0:00 / 0:08</output></div>';
  const button = target.querySelector('button');
  const output = target.querySelector('output');
  const melody = page.slug === 'return' ? [57, 60, 64, 67, 64, 60, 55, 59, 62, 67, 62, 59, 53, 57, 60, 64] :
    [60, 64, 67, 72, 71, 67, 64, 62, 60, 62, 64, 67, 69, 67, 64, 60];
  let context, timer;
  function stop() {
    clearInterval(timer);
    context?.close().catch(() => {});
    context = null;
    button.textContent = '▶ 試聴';
  }
  button.addEventListener('click', async () => {
    if (context) { stop(); return; }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) { output.textContent = 'この端末では試聴できません。'; return; }
    const playback = new Audio();
    context = playback;
    button.textContent = '■ 停止';
    try { await playback.resume(); } catch {
      if (context === playback) { stop(); output.textContent = '試聴を開始できませんでした。'; }
      return;
    }
    if (context !== playback) return;
    const start = playback.currentTime + .03;
    melody.forEach((note, index) => {
      const time = start + index * .47;
      for (const [octave, volume, duration] of [[0, .12, .62], [-1, index % 4 === 0 ? .085 : .012, .8]]) {
        const oscillator = playback.createOscillator();
        const envelope = playback.createGain();
        oscillator.type = octave ? 'sine' : 'triangle';
        oscillator.frequency.value = 440 * 2 ** ((note + 12 * octave - 69) / 12);
        envelope.gain.setValueAtTime(.001, time);
        envelope.gain.exponentialRampToValueAtTime(volume, time + .018);
        envelope.gain.exponentialRampToValueAtTime(.001, time + duration);
        oscillator.connect(envelope).connect(playback.destination);
        oscillator.start(time);
        oscillator.stop(time + duration);
      }
    });
    output.textContent = '0:00 / 0:08';
    timer = setInterval(() => {
      const seconds = Math.max(0, Math.floor(playback.currentTime - start));
      output.textContent = '0:0' + Math.min(8, seconds) + ' / 0:08';
      if (seconds >= 8) stop();
    }, 180);
  });
  return stop;
}

function filmPreview(target, _site, page) {
  if (!page) return;
  target.innerHTML = '<div class="utility film"><canvas width="720" height="360" role="img" aria-label="短編映像のプレビュー"></canvas>' +
    '<button type="button">▶ 再生</button> <output aria-live="polite">0:00 / 0:10</output></div>';
  const canvas = target.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const button = target.querySelector('button');
  const output = target.querySelector('output');
  const sky = page.slug === 'sky';
  let start, frame, elapsed = 0;
  function draw(seconds) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 360);
    gradient.addColorStop(0, sky ? '#334d7b' : '#172344');
    gradient.addColorStop(.62, sky ? '#e9b7a4' : '#b38291');
    gradient.addColorStop(1, '#233d58');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 720, 360);
    ctx.fillStyle = '#ffe0ac';
    ctx.beginPath();
    ctx.arc(440 + seconds * 1.5, 147, 34, 0, 2 * Math.PI);
    ctx.fill();
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = i % 2 ? '#a993aa77' : '#4b577966';
      ctx.beginPath();
      ctx.ellipse((i * 142 + seconds * (i % 3 + 4)) % 960 - 120, 80 + i % 5 * 26, 165 - i * 9, 9 + i % 3 * 6, -.05, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.fillStyle = '#263754';
    ctx.fillRect(0, 243, 720, 117);
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = i % 2 ? '#7b74846a' : '#b99d9860';
      ctx.fillRect((i * 133 + seconds * 19) % 800 - 70, 248 + i * 6, 55 + i * 3, 2);
    }
    if (!sky) {
      for (let i = 0; i < 16; i++) {
        const x = (i * 53 + seconds * 10) % 760 - 20;
        const h = 14 + (i * 19) % 35;
        ctx.fillStyle = '#212944';
        ctx.fillRect(x, 245 - h, 34, h);
        ctx.fillStyle = '#fbd599';
        ctx.fillRect(x + 6, 253 - h, 4, 3);
        ctx.fillRect(x + 22, 261 - h, 4, 3);
      }
    }
  }
  const stop = () => {
    cancelAnimationFrame(frame);
    start = undefined;
    button.textContent = '▶ 再生';
  };
  function tick(now) {
    start ??= now - elapsed * 1000;
    const previous = Math.floor(elapsed);
    elapsed = Math.min(10, (now - start) / 1000);
    const seconds = Math.floor(elapsed);
    if (seconds !== previous) output.textContent = '0:' + String(seconds).padStart(2, '0') + ' / 0:10';
    draw(elapsed);
    if (elapsed >= 10) stop();
    else frame = requestAnimationFrame(tick);
  }
  button.addEventListener('click', () => {
    if (start !== undefined || button.textContent === 'Ⅱ 一時停止') { stop(); return; }
    if (elapsed >= 10) { elapsed = 0; output.textContent = '0:00 / 0:10'; }
    button.textContent = 'Ⅱ 一時停止';
    frame = requestAnimationFrame(tick);
  });
  draw(0);
  return stop;
}

function download(target, site, page) {
  if (!page) return;
  const link = document.createElement('a');
  link.textContent = site.language === 'en' ? 'Download text' : 'テキストをダウンロード';
  link.className = 'download-link';
  link.download = page.slug + '.txt';
  link.href = URL.createObjectURL(new Blob([page.title, '\n\n', page.body, '\n'], { type: 'text/plain;charset=utf-8' }));
  target.append(link);
  return () => URL.revokeObjectURL(link.href);
}

const number = (value, precision = 2) => value.toLocaleString('ja-JP', { maximumFractionDigits: precision });
export const enhancements = {
  'lexicon.ch': dictionary, 'post.sl': mail, 'market.sl': shop, 'staff.sl': shop, 'circle.sl': social, 'square.ch': social,
  'pulse.com': audioPreview, 'frame.com': filmPreview, 'lunade.sl': download, 'womiz.org': download,
  'weather.sl': target => converter(target, ['°C → °M', '°M → °C'], (value, direction) =>
    direction ? number((127 - value) / .74) + ' °C' : number(127 - value * .74) + ' °M', 20),
  'exchange.ov': target => converter(target, ['!abyaren → 円', '円 → !abyaren', '!abyang → 円', '円 → !abyang'], (value, direction) => [
    number(value * 153) + ' 円', number(value / 153, 6) + ' !abyaren',
    number(value * 153 * .55) + ' 円', number(value / (153 * .55), 6) + ' !abyang'
  ][direction], 1)
};
