import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { places } from '../src/data.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cache = path.join(root, 'tmp', 'photo-review');
let extras = [];
try { extras = JSON.parse(await readFile(path.join(cache, 'extras.json'), 'utf8')); } catch {}
const assetPaths = new Map();
const groups = places.map((place) => {
  const current = [place.photo, ...(place.photos ?? [])].filter(Boolean).filter((p) => p.src.startsWith('/assets/'));
  const candidates = current.map((p) => {
    const url = '/current/' + path.basename(p.src);
    assetPaths.set(url, path.join(root, 'public', 'assets', path.basename(p.src)));
    return { ...p, image: url, title: p.alt };
  });
  for (const extra of extras.filter((p) => p.placeId === place.id)) {
    if (candidates.some((p) => p.sourceUrl && decodeURIComponent(p.sourceUrl).toLowerCase() === decodeURIComponent(extra.sourceUrl).toLowerCase())) continue;
    const url = '/candidate/' + extra.file;
    assetPaths.set(url, path.join(cache, extra.file));
    candidates.push({ ...extra, image: url, title: extra.title + ' · yeni aday' });
  }
  return { id: place.id, name: place.name, reference: place.visualReference?.url, candidates };
});
const escape = (value = '') => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const cards = groups.map((group, gi) => {
  const code = String(gi + 1).padStart(2, '0');
  return `<section id="place-${code}"><h2>${escape(group.name)}</h2><div class="cards">${group.candidates.map((p, pi) => {
    const key = `${code}-${String(pi + 1).padStart(2, '0')}`;
    return `<article><button class="preview" type="button" data-image="${escape(p.image)}" data-title="${escape(p.title)}"><img loading="lazy" src="${escape(p.image)}" alt="${escape(p.title)}"></button>
      <div class="copy"><strong>${key}</strong><p>${escape(p.title)}</p><small>${escape(p.author)} · ${escape(p.license)}</small>
      <div class="actions">${p.sourceUrl ? `<a href="${escape(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">Kaynak</a>` : `<span>${escape(p.sourceLabel)}</span>`}
      ${p.licenseUrl ? `<a href="${escape(p.licenseUrl)}" target="_blank" rel="noopener noreferrer">Lisans</a>` : ''}
      <button type="button" class="choose" data-code="${key}" data-place="${code}" aria-pressed="false">Seç</button></div></div></article>`;
  }).join('')}</div>${group.candidates.length ? '' : `<p class="empty">Yayın izni doğrulanmış yer fotoğrafı bulunamadı. ${group.reference ? `<a href="${escape(group.reference)}" target="_blank" rel="noopener noreferrer">Görsel kaydını incele</a>` : ''}</p>`}</section>`;
}).join('');
const nav = groups.map((g, i) => `<a href="#place-${String(i + 1).padStart(2, '0')}">${escape(g.name)}</a>`).join('');
const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Diyarbakır · Fotoğraf seçimi</title><style>
*{box-sizing:border-box}body{margin:0;background:#f5f2e9;color:#26382e;font:16px/1.5 system-ui,sans-serif}main{max-width:1250px;margin:auto;padding:24px}
header{padding:20px 0}h1,h2{font-family:Georgia,serif;font-weight:500;line-height:1.15}h1{font-size:clamp(32px,5vw,58px);margin:0}h2{font-size:30px;margin:0 0 14px}
nav,.actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px}nav a,.actions a{color:#365c47}nav a{padding:7px 11px;border:1px solid #d6d7c9;border-radius:20px;text-decoration:none;background:#fffdf7}
section{margin:30px 0;scroll-margin-top:12px}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(310px,100%),1fr));gap:16px}
article{background:#fffdf7;border:1px solid #d9d9cb;border-radius:10px;overflow:hidden}article.selected{outline:3px solid #567b5e}
button{font:inherit;cursor:pointer}.preview{display:block;width:100%;height:clamp(220px,26vw,370px);border:0;background:#26312a;padding:0}
.preview img{width:100%;height:100%;object-fit:contain}.copy{padding:13px}.copy p{margin:5px 0}.copy small,.actions span{color:#637267}.actions{margin-top:10px;font-size:14px}
.choose,#copy{border:1px solid #42664c;background:#42664c;color:white;border-radius:6px;padding:8px 14px}.choose{margin-left:auto}.choose[aria-pressed=true]{background:#e1eddf;color:#274331}
.toolbar{position:sticky;top:0;z-index:2;background:#f5f2e9f5;padding:10px 0;border-bottom:1px solid #d6d7c9;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
textarea{width:100%;min-height:72px;border:1px solid #c9cbbf;border-radius:5px;padding:8px;font:inherit}dialog{border:0;padding:0;background:#202923;color:white;max-width:96vw;max-height:96vh;border-radius:8px}
dialog::backdrop{background:#111c16db}dialog img{display:block;max-width:92vw;max-height:83vh;object-fit:contain}dialog p{padding:0 12px}#close{position:absolute;right:8px;top:8px;border:0;border-radius:50%;width:38px;height:38px;background:#fff;color:#24352b}
.empty{padding:16px;border:1px solid #d6d7c9;border-radius:8px}a:focus-visible,button:focus-visible{outline:3px solid #a56d40;outline-offset:3px}
</style></head><body><main><header><p>Diyarbakır’ın Türkü Haritası · Yerel inceleme</p><h1>Fotoğraf seçimi</h1>
<p>Her durak için en fazla üç fotoğraf seç. Seçim sırası galerideki sıralamayı belirler. Fotoğrafa basarak büyütebilirsin.</p>
<nav>${nav}</nav><p>Önceki görsel referansları ·
<a href="https://kureansiklopedi.com/tr/detay/on-gozlu-kopru" target="_blank" rel="noopener noreferrer">Küre Ansiklopedi</a> ·
<a href="https://whc.unesco.org/en/list/1488/" target="_blank" rel="noopener noreferrer">UNESCO</a> ·
<a href="https://goturkiye.com/diyarbakir" target="_blank" rel="noopener noreferrer">GoTürkiye</a> ·
<a href="https://diyarbakir.meb.gov.tr/meb_iys_dosyalar/2020_02/13115346_lise.pdf#page=96" target="_blank" rel="noopener noreferrer">Diyarbakır MEB</a></p></header>
<div class="toolbar"><strong id="count">0 seçim</strong><button id="copy">Seçim kodlarını kopyala</button><span id="status" role="status"></span></div>
${cards}<h2>Seçimlerin</h2><textarea id="output" readonly aria-label="Seçim kodları"></textarea>
<dialog id="zoom"><button id="close" aria-label="Kapat">×</button><img id="large" alt=""><p id="caption"></p></dialog></main>
<script>
const storageKey='diyarbakir-photo-review-v1';let selected=[];
try{selected=JSON.parse(localStorage.getItem(storageKey)||'[]')}catch{}
const buttons=[...document.querySelectorAll('.choose')];const valid=new Set(buttons.map(b=>b.dataset.code));selected=selected.filter(c=>valid.has(c));
function render(){for(const b of buttons){const chosen=selected.includes(b.dataset.code);b.setAttribute('aria-pressed',String(chosen));b.textContent=chosen?'Seçildi · '+(selected.filter(c=>c.startsWith(b.dataset.place+'-')).indexOf(b.dataset.code)+1):'Seç';b.closest('article').classList.toggle('selected',chosen)}
document.querySelector('#count').textContent=selected.length+' seçim';document.querySelector('#output').value=selected.join(', ');try{localStorage.setItem(storageKey,JSON.stringify(selected))}catch{}}
for(const b of buttons)b.addEventListener('click',()=>{const code=b.dataset.code;if(selected.includes(code))selected=selected.filter(c=>c!==code);else{if(selected.filter(c=>c.startsWith(b.dataset.place+'-')).length>=3){document.querySelector('#status').textContent='Bu durak için en fazla üç fotoğraf seçebilirsin.';return}selected.push(code)}document.querySelector('#status').textContent='';render()});
document.querySelector('#copy').onclick=async()=>{const value=document.querySelector('#output').value;try{await navigator.clipboard.writeText(value);document.querySelector('#status').textContent='Kopyalandı. Kodları sohbete gönder.'}catch{document.querySelector('#output').focus();document.querySelector('#output').select();document.querySelector('#status').textContent='Kodları alttaki alandan kopyalayabilirsin.'}};
const zoom=document.querySelector('#zoom');for(const b of document.querySelectorAll('.preview'))b.onclick=()=>{const img=document.querySelector('#large');img.src=b.dataset.image;img.alt=b.dataset.title;document.querySelector('#caption').textContent=b.dataset.title;zoom.showModal()};
document.querySelector('#close').onclick=()=>zoom.close();zoom.onclick=e=>{if(e.target===zoom)zoom.close()};render();
</script></body></html>`;
createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://127.0.0.1').pathname;
  if (url === '/') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(html); return; }
  const file = assetPaths.get(decodeURIComponent(url));
  if (!file) { res.writeHead(404); res.end(); return; }
  try {
    const data = await readFile(file);
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { 'Content-Type': ext === '.png' ? 'image/png' : 'image/jpeg' }); res.end(data);
  } catch { res.writeHead(404); res.end(); }
}).listen(Number(process.env.PHOTO_REVIEW_PORT || 4176), '127.0.0.1', () => {
  console.log('Fotoğraf seçimi: http://127.0.0.1:' + (process.env.PHOTO_REVIEW_PORT || 4176) + '/');
});
