/* main.js — owned by B (interaction).
   Only add/remove classes and update text/numbers here. Content comes from content.js. */
{
const C = window.CONTENT, $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const img = n => `images/${n}.webp`;
/* Small memory in this visitor's own browser. If the browser blocks it, the page still works. */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked: skip saving */ } }
};

/* ===== 1. Home: pull the cord to switch the light on and off ===== */
const lines = ['lights off ✓', 'back on… again?', 'off again. nice!', 'on, off, on… dizzy?'];
let pulls = 0;
const pullCord = () => {
  const off = $('home').classList.toggle('off');
  document.documentElement.classList.toggle('off', off);
  pulls++;
  const msg = off ? (pulls > 4 ? lines[3] : pulls > 1 ? lines[2] : lines[0]) : lines[1];
  $('bulbmsg').textContent = pulls > 1 ? `${msg} (${pulls} pulls)` : msg;
};
/* drag the cord down to pull it; a tap also works */
{
  const zone = $('bulb'), bl = document.querySelector('.bulb');
  let y0 = null, dy = 0;
  const pullTo = d => { bl.style.transform = `translateY(${d}px)`; };
  zone.addEventListener('pointerdown', e => { y0 = e.clientY; dy = 0; bl.classList.add('down'); zone.setPointerCapture(e.pointerId); });
  zone.addEventListener('pointermove', e => { if (y0 === null) return; dy = Math.max(0, Math.min(70, e.clientY - y0)); pullTo(dy); });
  const release = () => {
    if (y0 === null) return; y0 = null; bl.classList.remove('down');
    if (dy < 6) { pullTo(28); setTimeout(() => { pullTo(0); }, 140); }
    else pullTo(0);
    pullCord();
  };
  zone.addEventListener('pointerup', release);
  zone.addEventListener('pointercancel', () => { y0 = null; bl.classList.remove('down'); pullTo(0); });
  zone.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pullTo(28); setTimeout(() => pullTo(0), 140); pullCord(); } });
}

/* ===== 2. Myth busters ===== */
/* guess = the first guess for each card. Only the first one counts. */
const guess = {}, mg = $('mgrid');
mg.innerHTML = C.myths.map((m, i) => `<div class="flip" data-i="${i}"><div class="inner">
<div class="face front"><div class="pic"><img src="${img(m.img)}" alt="" loading="lazy"></div><small>Q${i + 1}</small><p id="mq${i}">${esc(m.q)}</p>
<div class="opts" role="group" aria-labelledby="mq${i}">${m.opts.map((o, k) => `<button type="button" data-k="${k}">${esc(o)}</button>`).join('')}</div></div>
<div class="face back" inert><div class="pic"><img src="${img(m.img)}" alt="" loading="lazy"></div><div id="ma${i}"><b class="verdict"></b><small>${esc(m.a)}</small><p>${esc(m.fact)}</p></div><button type="button" class="turn" aria-describedby="ma${i}">Flip back</button></div>
</div></div>`).join('');
const cards = [...mg.children];
const flip = (b, open) => { b.classList.toggle('on', open); b.querySelector('.front').inert = open; b.querySelector('.back').inert = !open; };
const mupd = () => {
  const ids = Object.keys(guess), n = ids.length, right = ids.filter(i => guess[i] === C.myths[i].ok).length, all = C.myths.length;
  $('mcount').textContent = n === all ? `Finished! You got ${right} of ${all} right` : `${n} / ${all} answered` + (n ? ` · ${right} right` : '');
  $('mfill').style.width = n / all * 100 + '%';
};
mg.addEventListener('click', e => {
  const b = e.target.closest('.flip'); if (!b) return;
  const i = +b.dataset.i, o = e.target.closest('.opts button');
  if (!(i in guess)) {
    if (!o) return;   /* no peeking: pick a guess first */
    guess[i] = +o.dataset.k;
    const right = guess[i] === C.myths[i].ok;
    b.classList.add(right ? 'right' : 'wrong'); o.classList.add('picked');
    b.querySelector('.verdict').textContent = right ? 'You got it!' : 'Not quite!';
    mupd();
  }
  const open = !b.classList.contains('on');
  flip(b, open);
  b.querySelector(open ? '.turn' : '.opts .picked').focus({ preventScroll: true });
});
$('mreset').addEventListener('click', () => {
  cards.forEach(b => { flip(b, false); b.classList.remove('right', 'wrong'); b.querySelectorAll('.picked').forEach(x => x.classList.remove('picked')); delete guess[b.dataset.i]; });
  mupd();
});
mupd();

/* ===== 2b. Where power comes from: click a stop, zoom to it, swap the text, mark it, count progress =====
   Sleeps until the page has A's #map and content.js has C's powerStops. The names it needs are in README.md. */
if ($('map') && C.powerStops) {
  const stops = [...$('map').querySelectorAll('.stop')], view = $('mapview'), visited = new Set(), ZOOM = 2.2, MS = 700;
  let cur = -1, cam = { x: 50, y: 50, z: 1 }, mapRaf;
  const aim = c => { view.style.transform = `scale(${c.z}) translate(${50 - c.x}%, ${50 - c.y}%)`; };
  const flyTo = to => {
    cancelAnimationFrame(mapRaf);
    const from = cam, t0 = performance.now(), D = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : MS;
    const step = t => {
      const k = Math.max(0, Math.min(1, (t - t0) / D)), e = k < .5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2;
      cam = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, z: from.z + (to.z - from.z) * e };
      aim(cam); if (k < 1) mapRaf = requestAnimationFrame(step);
    };
    mapRaf = requestAnimationFrame(step);
  };
  /* stay inside the picture, so zooming on a stop near the edge never shows empty space */
  const inside = v => Math.max(50 / ZOOM, Math.min(100 - 50 / ZOOM, v));
  const goTo = i => {
    cur = i === cur ? -1 : i;   /* clicking the current stop again zooms back out */
    stops.forEach((s, k) => { s.classList.toggle('on', k === cur); if (k === cur) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); });
    if (cur < 0) return flyTo({ x: 50, y: 50, z: 1 });
    const d = C.powerStops[cur]; visited.add(cur);
    $('mstop').textContent = d.title; $('minfo').textContent = d.text;
    $('mapcount').textContent = `${visited.size} / ${stops.length} stops`; $('mapfill').style.width = visited.size / stops.length * 100 + '%';
    flyTo({ x: inside(d.x), y: inside(d.y), z: ZOOM });
  };
  stops.forEach((s, i) => s.addEventListener('click', () => goTo(i)));
}

/* ===== 3. The room ===== */
const devs = [...document.querySelectorAll('.dev')], MAX = Object.values(C.watts).reduce((a, b) => a + b, 0);
const rupd = () => {
  let w = 0, lightsOn = 0;
  devs.forEach(d => { if (d.classList.contains('on')) { w += C.watts[d.dataset.id]; if (d.dataset.id === 'light' || d.dataset.id === 'lamp') lightsOn++; } });
  $('wnow').textContent = w; $('shade').style.opacity = lightsOn ? 0 : .22; $('wfill').style.width = (w / MAX * 100) + '%';

  let kwh = 0; const rows = [];
  devs.forEach(d => { const id = d.dataset.id, on = d.classList.contains('on'); d.setAttribute('aria-pressed', on); const k = on ? C.watts[id] * C.hours[id] * 30 / 1000 : 0; kwh += k; rows.push({ id, on, k, full: C.watts[id] * C.hours[id] * 30 / 1000 }); });
  const top = Math.max(...devs.map(d => C.watts[d.dataset.id] * C.hours[d.dataset.id] * 30 / 1000));
  $('rlist').innerHTML = rows.sort((a, b) => C.watts[b.id] * C.hours[b.id] - C.watts[a.id] * C.hours[a.id]).map(r => `<div class="rrow${r.on ? '' : ' x'}"><span class="rn">${C.short[r.id]}</span><span class="rh">${C.watts[r.id]} W × ${C.hours[r.id]} h</span><span class="rb"><i style="width:${r.k / top * 100}%"></i></span><span class="rk">${r.full < 10 ? r.full.toFixed(1) : Math.round(r.full)} kWh</span></div>`).join('');
  $('rtot').textContent = Math.round(kwh);
  const co2 = kwh * C.co2PerKwh, trees = Math.round(co2 / C.treeKgPerYear), rm = kwh * C.rmPerKwh;
  const tree = '<svg viewBox="0 0 20 28"><g style="fill:var(--l)"><circle cx="10" cy="10" r="8" style="stroke:var(--cream)" stroke-width="1.2"/><circle cx="6" cy="13" r="5"/><circle cx="14" cy="13" r="5"/></g><rect x="8.5" y="16" width="3" height="11" style="fill:var(--wood)"/></svg>';
  $('money').innerHTML = w ? `<div>In one month, the power station burns gas and coal to make this, releasing</div><div class="bign">${Math.round(co2)} kg <small>of CO₂</small></div>
<div class="eq">= ${trees} tree${trees === 1 ? '' : 's'} working a whole year to soak it up</div><div class="cups">${tree.repeat(Math.min(trees, 40))}</div>` : '<div class="bign">0 kg <small>of CO₂</small></div><div class="eq">Nothing burned for an empty room. Well done.</div>';
};
devs.forEach(d => d.querySelector('.nm').insertAdjacentHTML('beforeend', `<small> · ${C.hours[d.dataset.id]}h/day</small>`));
/* celebrate when the last appliance goes off: leaves fall and a message shows for a few seconds */
let cheerT;
const calm = () => { clearTimeout(cheerT); $('party').innerHTML = ''; $('cheer').classList.remove('show'); $('cheer').textContent = ''; };
const celebrate = () => {
  calm();
  const kwh = Math.round(devs.reduce((a, d) => a + C.watts[d.dataset.id] * C.hours[d.dataset.id] * 30 / 1000, 0));
  $('party').innerHTML = Array.from({ length: 28 }, () => `<i style="--x:${Math.round(Math.random() * 100)}%;--wait:${(Math.random() * .9).toFixed(2)}s;--turn:${Math.round(Math.random() * 720 - 360)}deg"></i>`).join('');
  $('cheer').textContent = `All off! That saves ${kwh} kWh a month.`; $('cheer').classList.add('show');
  cheerT = setTimeout(calm, 4200);
};
devs.forEach(d => d.addEventListener('click', () => { d.classList.toggle('on'); rupd(); if (devs.some(x => x.classList.contains('on'))) calm(); else celebrate(); }));
$('rreset').addEventListener('click', () => { devs.forEach(d => d.classList.add('on')); calm(); rupd(); });
rupd();

/* ===== 4. Game: catch the good habits ===== */
const arena = $('arena'), basket = $('basket'), GAME_TIME = 40, LIVES = 3;
let items = [], bx = 0, run = false, last = 0, spawnT = 0, score = 0, lives = LIVES, tLeft = GAME_TIME, learned = new Map(), caught = 0, raf;
let best = Math.max(0, Number(store.get('ce-best', 0)) || 0);   /* best score on this device */
$('gbest').textContent = best;
const drawLives = () => $('glives').innerHTML = Array.from({ length: LIVES }, (_, i) => `<i class="${i < lives ? '' : 'x'}"></i>`).join('');
const setBasket = x => { const W = arena.clientWidth, bw = basket.offsetWidth; bx = Math.max(0, Math.min(W - bw, x - bw / 2)); basket.style.transform = `translateX(${bx}px)`; };
arena.addEventListener('pointermove', e => { const r = arena.getBoundingClientRect(); setBasket(e.clientX - r.left); });
arena.addEventListener('pointerdown', e => { const r = arena.getBoundingClientRect(); setBasket(e.clientX - r.left); });
const keys = {};
addEventListener('keydown', e => { if (run && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { keys[e.key] = 1; e.preventDefault(); } });
addEventListener('keyup', e => { keys[e.key] = 0; });

const pop = (txt, x, y, cls) => { const p = document.createElement('div'); p.className = 'pop ' + cls; p.textContent = txt; p.style.cssText = `left:${x}px;top:${y}px`; arena.appendChild(p); setTimeout(() => p.remove(), 900); };
let toastT;
const toast = t => { $('toast').textContent = t; $('toast').classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('show'), 2600); };

const spawn = () => {
  const good = Math.random() < .55, list = good ? C.goodHabits : C.badHabits, d = list[Math.random() * list.length | 0];
  const el = document.createElement('div'); el.className = 'item';
  el.className = 'item ' + (good ? 'good' : 'bad');
  el.innerHTML = `<div class="ic"><img src="${img(d.img)}" alt=""></div><span>${esc(d.label)}</span>`;
  arena.appendChild(el);
  const W = arena.clientWidth, w = el.offsetWidth;
  items.push({ el, d, good, x: Math.random() * (W - w), y: -110, v: 120 + (GAME_TIME - tLeft) * 4 + Math.random() * 40, w });
};

const end = why => {
  run = false; cancelAnimationFrame(raf); items.forEach(i => i.el.remove()); items = [];
  const RANKS = [[260, "Mum's Favourite Child", "Finally, someone who actually listened when mum shouted \"Tutup lampu!\""], [190, 'Professional Light Assassin', 'Lights see you coming and switch themselves off out of fear.'], [130, 'Half-Charged Hero', 'Like your phone at 50%. Not bad, but no need to feel too proud.'], [70, 'Certified Aircond Addict', 'Your air-con has been on so long it thinks it is part of the family.'], [0, "TNB's VIP Customer", 'TNB sends you a thank-you card every month.']];
  const [, rank, quip] = RANKS.find(r => score >= r[0]);
  const record = score > best;
  if (record) { best = score; store.set('ce-best', best); $('gbest').textContent = best; }
  $('gtitle').textContent = rank;
  $('gsum').innerHTML = `<p class="rank">${why}${record ? ' New best!' : ''}</p>${quip}<br>Score <b>${score}</b> · ${caught} good habit${caught === 1 ? '' : 's'} caught${record || !best ? '' : ` · Your best <b>${best}</b>`}`;
  $('glearn').innerHTML = learned.size ? '<li style="list-style:none;margin-left:-20px;font-weight:800">Remember:</li>' + [...learned.values()].map(f => `<li>${esc(f)}</li>`).join('') : '';
  $('gstart').textContent = 'Play again'; $('gover').hidden = false;
};

const loop = t => {
  const dt = Math.min(.05, (t - last) / 1000); last = t;
  if (keys.ArrowLeft) setBasket(bx + basket.offsetWidth / 2 - 520 * dt);
  if (keys.ArrowRight) setBasket(bx + basket.offsetWidth / 2 + 520 * dt);
  tLeft -= dt; $('gtime').textContent = Math.max(0, Math.ceil(tLeft));
  spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = Math.max(.55, 1.15 - (GAME_TIME - tLeft) * .015); }
  const H = arena.clientHeight, bh = basket.offsetHeight, top = H - bh + bh * .574, bw = basket.offsetWidth, l = bx + bw * .11, r = bx + bw * .87;
  items = items.filter(it => {
    it.y += it.v * dt;
    const bottom = it.y + 84;
    if (bottom >= top && bottom <= top + 34 && it.x + it.w * .7 > l && it.x + it.w * .3 < r) {
      if (it.good) { score += 10; caught++; pop('+10', it.x + 20, top - 30, 'g'); }
      else { lives--; drawLives(); learned.set(it.d.label, it.d.fact); toast('Oops! ' + it.d.fact); pop('−1 life', it.x, top - 30, 'r'); }
      $('gscore').textContent = score; it.el.remove(); return false;
    }
    if (it.y > H) { it.el.remove(); return false; }
    it.el.style.transform = `translate(${it.x}px,${it.y}px)`; return true;
  });
  if (lives <= 0) return end('Lights out!');
  if (tLeft <= 0) return end("Time's up!");
  raf = requestAnimationFrame(loop);
};

$('gstart').addEventListener('click', () => {
  score = 0; lives = LIVES; tLeft = GAME_TIME; caught = 0; learned.clear(); spawnT = 0;
  $('gscore').textContent = 0; drawLives(); $('gover').hidden = true;
  setBasket(arena.clientWidth / 2); run = true; last = performance.now(); raf = requestAnimationFrame(loop);
});
drawLives(); setBasket(arena.clientWidth / 2);
new ResizeObserver(() => { if (!run) setBasket(arena.clientWidth / 2); }).observe(arena);

/* ===== 5. Feedback: rating, pledges, tree ===== */
const B = '<svg viewBox="0 0 40 50"><path class="g" d="M20 3a15 15 0 0 0-9 27c2 2 3 4 3 6v2h12v-2c0-2 1-4 3-6A15 15 0 0 0 20 3z" style="stroke:var(--f)" stroke-width="2.5"/><rect x="14" y="40" width="12" height="6" rx="2" style="fill:var(--l)"/></svg>';
$('rate').innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}" aria-label="${n} of 5">${B}</button>`).join('');
let rating = 0;
const setRate = n => { rating = n; [...$('rate').children].forEach((x, k) => x.classList.toggle('on', k < n)); };
$('rate').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; setRate(+b.dataset.n); $('rmsg').textContent = C.ratingMsg[rating - 1]; });
$('fav').innerHTML = C.favParts.map((p, i) => `<label><input type="radio" name="fav" value="${esc(p)}">${esc(p)}</label>`).join('');
$('chips').innerHTML = C.pledges.map((p, i) => `<label><input type="checkbox" id="pl${i}" value="${esc(p)}">${esc(p)}</label>`).join('');

const SPOTS = [[21, 19], [33, 11], [52, 11], [69, 16], [86, 24], [72, 32], [18, 39], [8, 44], [16, 53], [83, 48], [90, 57]];
/* This visitor's own leaves and rating are remembered on their device. Sharing them with everyone needs C's Google Form. */
const kept = store.get('ce-feedback', {}) || {};
const mine = (Array.isArray(kept.leaves) ? kept.leaves : []).filter(l => Array.isArray(l) && l.length === 3).slice(0, 20);
const leaves = [...mine, ...C.sampleLeaves];
if (kept.rating >= 1 && kept.rating <= 5) $('rmsg').textContent = `Last time you gave us ${kept.rating} of 5 bulbs. Tap to rate again.`;
const drawTree = () => {
  $('tree').innerHTML = leaves.slice(0, SPOTS.length).map((l, i) => `<span class="leaf" tabindex="0" style="left:${SPOTS[i][0]}%;top:${SPOTS[i][1]}%;--r:${i % 2 ? 6 : -6}deg">${esc(l[0])}<span class="tip">${esc(l[1])}${l[2] ? '<br>“' + esc(l[2]) + '”' : ''}</span></span>`).join('');
  $('lcount').textContent = leaves.length;
  $('lmore').textContent = leaves.length > SPOTS.length ? `(showing the newest ${SPOTS.length})` : '';
};
drawTree();
$('pform').addEventListener('submit', e => {
  e.preventDefault();
  const p = [...document.querySelectorAll('#chips input:checked')].map(x => x.value);
  const fav = (document.querySelector('#fav input:checked') || {}).value || '';
  if (!rating && !p.length && !$('pnote').value.trim()) { $('rmsg').textContent = 'Rate us, pick a pledge or leave a note first.'; return; }
  const F = C.feedbackForm || {};
  if (F.action) {
    const fd = new FormData(), add = (k, v) => { if (F[k] && v) fd.append(F[k], v); };
    add('rating', String(rating || '')); add('favourite', fav); add('pledges', p.join(', ')); add('name', $('pname').value.trim()); add('improve', $('pnote').value.trim());
    fetch(F.action, { method: 'POST', mode: 'no-cors', body: fd }).catch(() => {});
  }
  const note = $('pnote').value.trim(), leaf = [$('pname').value.trim() || 'Anonymous', p.join(' · ') || (note ? 'Left a note' : 'Rated the website'), note];
  leaves.unshift(leaf); mine.unshift(leaf);
  store.set('ce-feedback', { rating: rating || kept.rating || 0, leaves: mine.slice(0, 20) });
  drawTree(); e.target.reset(); setRate(0); $('rmsg').textContent = 'Your leaf is on the tree. Thank you!';
});

/* ===== 6. Survey results ===== */
const parseCSV = txt => {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"') { if (txt[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter(r => r.some(x => x.trim()));
};
const fromCSV = txt => {
  const [head, ...rows] = parseCSV(txt);
  if (!head) throw new Error('No rows found');
  const idx = {};
  C.survey.forEach(s => { idx[s.key] = head.findIndex(h => h.toLowerCase().includes(s.match.toLowerCase())); });
  if (idx.role < 0) throw new Error('Could not find the "role at MMU" column');
  return rows.map(r => { const o = {}; C.survey.forEach(s => { const v = idx[s.key] >= 0 ? (r[idx[s.key]] || '').trim() : ''; o[s.key] = s.multi ? v.split(/[,;]\s*/).filter(Boolean) : v; }); return o; });
};

/* Turn single replies into totals. A typed answer that is not on the list counts as "Other". */
const tally = rows => ({
  total: rows.length, live: true,
  counts: Object.fromEntries(C.survey.map(q => {
    const c = Object.fromEntries(q.options.map(o => [o, 0])), other = q.options.includes('Other');
    rows.forEach(r => new Set([].concat(r[q.key]).filter(Boolean).map(a => a in c ? a : other ? 'Other' : null)).forEach(a => { if (a) c[a]++; }));
    return [q.key, c];
  }))
});

let R = C.surveyResults, storyDone = false;
const share = (key, ...opts) => Math.round(opts.reduce((a, o) => a + (R.counts[key][o] || 0), 0) / R.total * 100);

const renderResults = () => {
  $('rsrc').textContent = R.live ? 'Live from Google Form' : 'MMU Electricity Survey';
  $('kpis').textContent = `${R.total} responses` + (R.period ? ` · ${R.period}` : '');
  const SN = R.total;
  const imp = share('importance', 'Very important', 'Important'), lightsA = share('lights', 'Always');
  const forget = share('difficulty', 'Forgetfulness'), willing = share('willing', 'Yes'), k = Math.round(forget / 10);
  const man = '<svg viewBox="0 0 24 40"><path d="M12 1.5a6.5 6.5 0 1 1 0 13a6.5 6.5 0 0 1 0-13zM2 40c0-15 4-22 10-22s10 7 10 22z"/></svg>';
  if (!storyDone) $('story').innerHTML = SN ? `<div class="in trio">
<div class="slide card s1"><p class="step">① What we say vs what we do</p>
<div class="bars"><div class="plot"><div class="bar1" style="--h:${imp}%"><span>${imp}%</span></div><div class="gap" style="--b:${lightsA}%;--h:${imp - lightsA}%"><span>${imp - lightsA}% gap</span></div><div class="bar2" style="--h:${lightsA}%"><span>${lightsA}%</span></div></div>
<div class="labels"><em>Say it matters</em><em>Always switch off</em></div></div>
<p class="say"><b class="cnt g" data-to="${imp}">0</b>% say saving electricity matters. Only <b class="cnt r" data-to="${lightsA}">0</b>% always switch off the lights.</p></div>
<div class="slide card s2"><p class="step">② Why the gap?</p>
<div class="crowd">${Array.from({ length: 10 }, (_, i) => `<span class="p ${i < k ? 'f' : ''}" style="--i:${i}">${i < k ? '<i>?</i>' : ''}${man}</span>`).join('')}</div>
<p class="say"><b class="r">${k} in 10</b> of us don't skip it on purpose. We simply <b class="r">forget</b>.</p>
<p class="punch late">Next time you leave a room… will you remember?</p></div>
<div class="slide card s3"><p class="step">③ The good news</p>
<div class="switch"><div class="knob"></div></div>
<p class="say"><b class="cnt g" data-to="${willing}">0</b>% want to do better.</p>
<p class="punch late">Be one who actually switches off.</p>
<p class="cta late2"><a class="btn y" href="#myths">Bust the myths</a> <a class="btn o" href="#feedback">Make a pledge</a></p></div>
</div>` : '';
  const countUp = el => { const to = +el.dataset.to, t0 = performance.now(), D = 1100; const f = t => { const p = Math.min(1, (t - t0) / D); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  if (!storyDone) {
    const slides = [...document.querySelectorAll('#story .slide')], wide = matchMedia('(min-width:901px)').matches;
    const play = (s, delay) => setTimeout(() => { s.classList.add('go'); s.querySelectorAll('.cnt').forEach((c, j) => setTimeout(() => countUp(c), j ? 1300 : 200)); }, delay);
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target);
      if (wide) { slides.forEach((s, i) => { io.unobserve(s); play(s, i * 2000); }); } else play(e.target, 0); }), { threshold: .4 });
    slides.forEach(s => io.observe(s));
  }
  storyDone = true;
};

/* ----- Full results: always showing, switched by the four tabs ----- */
const T = C.report, dec = (a, b) => (a / b * 100).toFixed(1) + '%';
const chart = q => {
  const c = R.counts[q.key], label = o => (q.labels || {})[o] || o;
  const opts = q.multi ? [...q.options].sort((a, b) => c[b] - c[a]) : q.options;
  return `<div class="chart card"><h3>${esc(q.q)}</h3><p class="sub">${q.multi ? 'People could tick more than one' : 'One answer each'} · ${R.total} people</p>
${opts.map(o => `<div class="bar"><span>${esc(label(o))}</span><span class="t"><i style="width:${c[o] / R.total * 100}%"></i></span><span class="v">${c[o]} (${dec(c[o], R.total)})</span></div>`).join('')}
${q.note && !R.live ? `<p class="takeaway">${esc(q.note)}</p>` : ''}</div>`;
};
const link = l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.t)}</a>`;
const TABS = [
  ['The numbers', () => `<div class="charts">${C.survey.map(chart).join('')}</div>`],
  ['Your ideas', () => `<p class="lead">${esc(T.ideasIntro)}</p><div class="ideas">${T.ideas.map(d => `<div class="idea"><h3>${esc(d.theme)}</h3><p><b>${d.n} of 45</b> suggestions</p>${d.quotes.map(q => `<p>“${esc(q)}”</p>`).join('')}</div>`).join('')}</div>`],
  ['Survey vs research', () => `<div class="charts">${T.research.map(d => `<div class="chart card"><h3>${esc(d.topic)}</h3><p><b>What MMU said</b><br>${esc(d.mmu)}</p><p><b>What research found</b><br>${esc(d.found)}</p><p class="takeaway"><b>Best move:</b> ${esc(d.move)}</p></div>`).join('')}</div>
<details><summary>Where the research comes from</summary><ul>${T.refs.map(l => `<li>${link(l)}</li>`).join('')}</ul></details>`],
  ['What MMU can do', () => `<div class="chart card"><ol class="plan">${T.plan.map(d => `<li><b>${esc(d.what)}</b><br>${esc(d.why)}</li>`).join('')}</ol></div>`]
];
let tab = 0;
const renderFull = () => {
  $('rtabs').innerHTML = TABS.map(([name], i) => `<button type="button" data-t="${i}" aria-pressed="${i === tab}">${name}</button>`).join('');
  $('rbody').innerHTML = TABS[tab][1]();
  $('rfiles').innerHTML = T.files.length ? 'Read the reports: ' + T.files.map(link).join(' · ') : '';
};
$('rtabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tab = +b.dataset.t; renderFull(); $('rtabs').children[tab].focus({ preventScroll: true }); });

renderResults(); renderFull();
if (C.surveyCsvUrl) {
  fetch(C.surveyCsvUrl).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(t => { const live = tally(fromCSV(t)); if (!live.total) throw new Error('No replies'); R = live; storyDone = false; renderResults(); renderFull(); })
    .catch(() => { $('rsrc').textContent = 'Could not load the Google Sheet. Showing saved results.'; });
}
}
