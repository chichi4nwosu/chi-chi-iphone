/* core.js — the “operating system”: lock screen, home screen, app windows,
   push/pop navigation, tab bars, gestures, Dynamic Island, Spotlight. */
(function () {
  const D = window.DATA;
  const { ic, STATUS, appIcon } = window.IC;

  /* ---------- tiny helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const on = (root, type, sel, fn) => root.addEventListener(type, e => { const t = e.target.closest(sel); if (t && root.contains(t)) fn(e, t); });
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const EASE = 'cubic-bezier(.32,.72,0,1)';
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dur = ms => (reduced ? 1 : ms);
  const store = {
    get(k, d) { try { const v = localStorage.getItem('ccip:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ccip:' + k, JSON.stringify(v)); } catch (e) { /* storage blocked: fine */ } }
  };
  const visible = list => list.filter(x => !x.placeholder || D.CONFIG.showPlaceholders);
  const timeStr = (d = new Date()) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M/i, '');
  const parseDate = s => (s ? new Date(s + 'T12:00:00') : null);
  const fmtDate = (s, o = { month: 'long', day: 'numeric', year: 'numeric' }) => { const d = parseDate(s); return d && !isNaN(d) ? d.toLocaleDateString('en-US', o) : ''; };
  const mmss = t => { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };

  /* ---------- global object ---------- */
  const IOS = window.IOS = {
    D, apps: {}, current: null, locked: true, busy: false, scale: 1, player: null,
    settings: Object.assign({ theme: 'light', wp: 'aurora', airplane: false, wifi: true, bt: true }, store.get('settings', {})),
    h: { $, $$, esc, el, on, clamp, EASE, dur, store, visible, timeStr, parseDate, fmtDate, mmss, ic }
  };
  IOS.saveSettings = () => store.set('settings', IOS.settings);

  let screen, home, windows, lock, island, statusbar, hi, hiZone, spot;

  /* ---------- photos ---------- */
  const photoOK = {};
  /* GitHub Pages is case-sensitive (photo.JPG ≠ photo.jpg). Try sensible spellings of a filename. */
  const variants = src => {
    const m = String(src).match(/^(.*)\.([A-Za-z]+)$/); if (!m) return [src];
    const exts = [...new Set([m[2], m[2].toLowerCase(), m[2].toUpperCase(), 'jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG', 'webp'])];
    return exts.map(e => `${m[1]}.${e}`);
  };
  IOS.imgFix = img => {
    img.dataset.o = img.dataset.o || img.getAttribute('src');
    const list = variants(img.dataset.o), i = (+img.dataset.v || 0) + 1;
    if (i < list.length) { img.dataset.v = i; img.src = list[i]; } else img.remove();
  };
  const loadFirst = list => new Promise(res => { let i = 0; const next = () => { if (i >= list.length) return res(null); const im = new Image(); im.onload = () => res(list[i]); im.onerror = () => { i++; next(); }; im.src = list[i]; }; next(); });
  IOS.probePhotos = () => { D.PHOTOS.forEach(p => loadFirst(variants(p.src)).then(ok => { if (ok) { p.src = ok; photoOK[p.id] = true; } else photoOK[p.id] = false; })); };
  IOS.photos = () => D.PHOTOS.filter(p => photoOK[p.id] !== false || D.CONFIG.showPlaceholders);
  IOS.photo = id => D.PHOTOS.find(p => p.id === id);
  const PAL = [['#9ec5e8', '#e8d3c4'], ['#b7d3b0', '#9bb3c9'], ['#e8c1b0', '#a9b6d3'], ['#c9b8e0', '#9fd0cf'], ['#e9d59a', '#e3a9a0'], ['#a8d5c6', '#c3b5de'], ['#f0b8c4', '#b5c9e8'], ['#c2d68f', '#8fc4c9']];
  IOS.palette = p => PAL[Math.max(0, D.PHOTOS.indexOf(p)) % PAL.length];
  IOS.tile = (p, o = {}) => {
    const [a, b] = IOS.palette(p);
    const tag = o.tag || 'button';
    return `<${tag} class="ph ${o.cls || ''}" ${o.attrs || ''} style="--c1:${a};--c2:${b}" aria-label="${esc(p.title)}">${ic('photo').replace('class="ic"', 'class="ic ph-i"')}<img src="${esc(p.src)}" alt="${esc(p.title)}" loading="lazy" decoding="async" onerror="IOS.imgFix(this)">${o.inner || ''}</${tag}>`;
  };

  /* ---------- status bar & chrome ---------- */
  function renderStatus() {
    const s = IOS.settings;
    const right = (s.airplane ? `<span style="display:flex">${ic('plane', 15)}</span>` : STATUS.signal) + (s.wifi ? STATUS.wifi : '') + STATUS.battery;
    $('.sb-cell.r', statusbar).innerHTML = right;
  }
  function tickClock() {
    const t = timeStr();
    $('.sb-time', statusbar).textContent = t;
    const lc = $('.lock-clock', lock); if (lc) lc.textContent = t;
    const ld = $('.lock-date', lock); if (ld) ld.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    const d = new Date();
    $$('.cal-dow').forEach(n => { if (n.closest('svg') && n.tagName === 'text') n.textContent = d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(); });
    $$('.cal-day').forEach(n => { if (n.tagName === 'text') n.textContent = d.getDate(); });
  }
  IOS.updateChrome = function () {
    let tone = 'light';
    if (IOS.locked) tone = 'dark';           // white lock screen → dark status text
    else if (IOS.current) {
      const w = IOS.current.win;
      tone = w._tone || w._baseTone || (IOS.settings.theme === 'dark' ? 'light' : 'dark');
    }
    statusbar.dataset.tone = tone;
    hi.dataset.tone = tone;
    hiZone.style.pointerEvents = IOS.current && !IOS.locked ? 'auto' : 'none';
  };
  IOS.setTone = (win, tone) => { win._tone = tone; IOS.updateChrome(); };
  IOS.applySettings = function () {
    screen.dataset.theme = IOS.settings.theme;
    screen.dataset.wp = IOS.settings.wp;
    renderStatus(); IOS.updateChrome();
  };

  /* ---------- sizing: desktop frame vs full-bleed phone ---------- */
  function fit() {
    const mobile = window.innerWidth <= 520 || (window.innerHeight <= 480 && 'ontouchstart' in window);
    document.body.classList.toggle('mobile', mobile);
    let s = 1;
    if (!mobile) s = Math.min(1, (window.innerHeight - 56) / 876, (window.innerWidth - 24) / 417);
    document.documentElement.style.setProperty('--s', s);
    IOS.scale = mobile ? 1 : s;
  }

  /* ---------- app registry ---------- */
  const GRID = ['photos', 'maps', 'calendar', 'contacts', 'notes', 'files', 'books', 'projects', 'settings'];
  const DOCK = ['camera', 'safari', 'messages', 'music'];
  IOS.register = app => { IOS.apps[app.id] = app; };

  function buildHome() {
    const item = (id, label) => {
      const a = IOS.apps[id]; if (!a) return '';
      return `<button class="app-item" data-app="${id}" aria-label="${esc(a.name)}"><span class="app-icon">${appIcon(a.icon)}</span>${label ? `<span class="lbl">${esc(a.name)}</span>` : ''}</button>`;
    };
    home.innerHTML = `<div class="app-grid">${GRID.map(id => item(id, true)).join('')}</div>
      <button class="search-pill" id="searchPill">${ic('search')}<span>Search</span></button>
      <div class="dock">${DOCK.map(id => item(id, false)).join('')}</div>`;
    on(home, 'click', '.app-item', (e, b) => { if (IOS._noClick) return; IOS.open(b.dataset.app, {}, $('.app-icon', b)); });
    $('#searchPill').addEventListener('click', openSpot);
  }

  /* ---------- opening & closing apps ---------- */
  function iconRect(id) {
    const W = screen.offsetWidth, H = screen.offsetHeight, s = IOS.scale;
    const icon = $(`.app-item[data-app="${id}"] .app-icon`, home);
    if (icon) { const r = icon.getBoundingClientRect(), sr = screen.getBoundingClientRect(); return { x: (r.left - sr.left) / s, y: (r.top - sr.top) / s, w: r.width / s, h: r.height / s }; }
    return { x: W / 2 - 30, y: H / 2 - 30, w: 60, h: 60 };
  }
  function zoomKF(rect) {
    const W = screen.offsetWidth, H = screen.offsetHeight;
    const k = rect.w / W, cx = rect.x + rect.w / 2, cy = rect.y + rect.h / 2;
    const tx = cx - k * W / 2, ty = cy - k * H / 2, inset = (H - W) / 2;
    return [
      { transform: `translate(${tx}px,${ty}px) scale(${k})`, clipPath: `inset(${inset}px 0px ${inset}px 0px round ${13.4 / k}px)` },
      { transform: 'translate(0px,0px) scale(1)', clipPath: 'inset(0px 0px 0px 0px round 0px)' }
    ];
  }
  function dragState(dy) {
    const W = screen.offsetWidth, H = screen.offsetHeight;
    const k = 1 - Math.min(1, Math.abs(dy) / 600) * .28;
    const r = Math.min(55, Math.abs(dy) * .45);
    return { transform: `translate(${W / 2 * (1 - k)}px,${H * (1 - k) + dy * .6}px) scale(${k})`, clipPath: `inset(0px round ${r / k}px)` };
  }

  IOS.open = function (id, args = {}, fromEl = null) {
    const app = IOS.apps[id];
    if (!app || IOS.busy || IOS.locked) return;
    let rect; // measure first: the element we zoom from may live inside the window we're about to remove
    if (fromEl) {
      const r = fromEl.getBoundingClientRect(), sr = screen.getBoundingClientRect(), s = IOS.scale;
      rect = { x: (r.left - sr.left) / s, y: (r.top - sr.top) / s, w: r.width / s, h: r.height / s };
    } else rect = iconRect(id);
    if (IOS.current) { // switching apps from inside another app
      if (IOS.current.id === id && app.reopen) { app.reopen(IOS.current.inst, args); return; }
      IOS.current.inst.onClose && IOS.current.inst.onClose();
      IOS.current.win.remove(); IOS.current = null; home.style.visibility = 'visible';
    }
    IOS.busy = true;
    const win = el(`<div class="window win-${id}" data-app="${id}"></div>`);
    windows.append(win);
    const inst = app.create(win, args) || {};
    IOS.current = { id, win, inst };
    const kf = zoomKF(rect);
    const a = win.animate(kf, { duration: dur(460), easing: EASE });
    home.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.14)', opacity: 0 }], { duration: dur(460), easing: EASE, fill: 'forwards' });
    setTimeout(IOS.updateChrome, 120);
    a.onfinish = () => { home.getAnimations().forEach(x => x.cancel()); home.style.visibility = 'hidden'; IOS.busy = false; updateIsland(); inst.onOpen && inst.onOpen(); };
    updateIsland();
  };

  function goHome(o = {}) {
    const cur = IOS.current;
    if (!cur || IOS.busy) return;
    IOS.busy = true;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    cur.inst.onClose && cur.inst.onClose();
    IOS.current = null;
    const { win } = cur;
    const end = zoomKF(iconRect(cur.id))[0];
    const start = o.dy != null ? dragState(o.dy) : { transform: 'translate(0px,0px) scale(1)', clipPath: 'inset(0px 0px 0px 0px round 0px)' };
    win.style.transition = 'none';
    home.style.visibility = 'visible';
    const a = win.animate([start, end], { duration: dur(o.dy != null ? 380 : 440), easing: EASE, fill: 'forwards' });
    win.style.transform = ''; win.style.clipPath = '';
    win.animate([{ opacity: 1 }, { opacity: 1, offset: .65 }, { opacity: 0 }], { duration: dur(o.dy != null ? 380 : 440), easing: 'linear', fill: 'forwards' });
    home.animate([{ transform: 'scale(1.14)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: dur(440), easing: EASE });
    IOS.updateChrome(); updateIsland();
    a.onfinish = () => { win.remove(); IOS.busy = false; };
  }
  IOS.home = goHome;

  /* ---------- home-indicator gesture ---------- */
  function initHiZone() {
    let st = null;
    hiZone.addEventListener('pointerdown', e => {
      if (!IOS.current || IOS.busy) return;
      st = { y: e.clientY, dy: 0, t: performance.now() };
      hiZone.setPointerCapture(e.pointerId);
    });
    hiZone.addEventListener('pointermove', e => {
      if (!st || !IOS.current) return;
      st.dy = Math.min(0, (e.clientY - st.y) / IOS.scale);
      if (st.dy < -4) { const s = dragState(st.dy), w = IOS.current.win; w.style.transform = s.transform; w.style.clipPath = s.clipPath; }
    });
    const end = e => {
      if (!st) return; const d = st; st = null;
      const w = IOS.current && IOS.current.win; if (!w) return;
      if (Math.abs(d.dy) < 6) { w.style.transform = ''; w.style.clipPath = ''; goHome(); return; }
      const v = d.dy / (performance.now() - d.t);
      if (d.dy < -70 || v < -.45) goHome({ dy: d.dy });
      else { w.style.transition = `transform .3s ${EASE},clip-path .3s ${EASE}`; w.style.transform = 'translate(0px,0px) scale(1)'; w.style.clipPath = 'inset(0px round 0px)'; setTimeout(() => { w.style.transition = ''; w.style.transform = ''; w.style.clipPath = ''; }, 320); }
    };
    hiZone.addEventListener('pointerup', end);
    hiZone.addEventListener('pointercancel', end);
  }

  /* ---------- lock screen ---------- */
  let greetTimer;
  const HELLOS = [['Hello', 'English'], ['Ndewo', 'Igbo'], ['Bonjour', 'French'], ['Olá', 'Portuguese'], ['Hola', 'Spanish']];
  function buildLock() {
    lock.innerHTML = `<div class="torch-glow"></div>
      <div class="lock-top"><div class="lock-pad">${ic('lock')}</div><div class="lock-date"></div><div class="lock-clock"></div></div>
      <div class="hello-wrap" aria-live="polite">${HELLOS.map(([w, l], i) => `<div class="hello ${i === 0 ? 'on' : ''}"><b>${w}</b><small>${l}</small></div>`).join('')}</div>
      <button class="lock-btn fl" id="torchBtn" aria-label="Flashlight">${ic('torch')}</button>
      <button class="lock-btn cm" id="lockCam" aria-label="Camera">${ic('cam')}</button>
      <div class="lock-prompt">Swipe up to open</div>`;
    let i = 0; const words = $$('.hello', lock);
    greetTimer = setInterval(() => { words[i].classList.remove('on'); i = (i + 1) % words.length; words[i].classList.add('on'); }, 2600);

    $('#torchBtn').addEventListener('click', e => { e.stopPropagation(); const on = lock.classList.toggle('torch'); e.currentTarget.classList.toggle('on', on); });
    $('#lockCam').addEventListener('click', e => { e.stopPropagation(); unlock('camera', e.currentTarget); });

    let drag = null;
    lock.addEventListener('pointerdown', e => {
      if (e.target.closest('.lock-btn') || !IOS.locked) return;
      drag = { y: e.clientY, t: performance.now(), dy: 0 };
      lock.setPointerCapture(e.pointerId); lock.style.transition = 'none';
    });
    lock.addEventListener('pointermove', e => {
      if (!drag) return;
      drag.dy = Math.min(0, (e.clientY - drag.y) / IOS.scale);
      lock.style.transform = `translateY(${drag.dy}px)`;
      lock.style.opacity = String(clamp(1 + drag.dy / 420, .2, 1));
    });
    const up = () => {
      if (!drag) return; const d = drag; drag = null;
      const v = d.dy / (performance.now() - d.t);
      if (Math.abs(d.dy) < 8 || d.dy < -110 || v < -.6) unlock();
      else { lock.style.transition = `transform .45s ${EASE},opacity .45s`; lock.style.transform = ''; lock.style.opacity = ''; }
    };
    lock.addEventListener('pointerup', up);
    lock.addEventListener('pointercancel', up);
  }
  function unlock(thenApp, fromEl) {
    if (!IOS.locked) return;
    IOS.locked = false; clearInterval(greetTimer);
    lock.style.transition = `transform .55s ${EASE},opacity .45s ease`;
    lock.style.transform = 'translateY(-104%)'; lock.style.opacity = '0';
    home.style.visibility = 'visible';
    home.animate([{ transform: 'scale(1.12)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: dur(520), easing: EASE });
    IOS.updateChrome();
    setTimeout(() => { lock.classList.add('hidden'); if (thenApp) IOS.open(thenApp, {}, fromEl); }, thenApp ? 260 : 560);
    if (thenApp) { /* allow open to run on hidden-lock timing */ }
  }
  IOS.relock = function () {
    if (IOS.locked) return;
    if (IOS.current) { IOS.current.inst.onClose && IOS.current.inst.onClose(); IOS.current.win.remove(); IOS.current = null; IOS.busy = false; }
    closeSpot(true);
    home.style.visibility = 'visible';
    IOS.locked = true;
    lock.classList.remove('hidden', 'torch'); $('#torchBtn').classList.remove('on');
    lock.style.transition = 'none'; lock.style.transform = ''; lock.style.opacity = '0';
    requestAnimationFrame(() => { lock.style.transition = 'opacity .35s'; lock.style.opacity = '1'; });
    IOS.updateChrome(); updateIsland();
    clearInterval(greetTimer);
    let i = 0; const words = $$('.hello', lock);
    words.forEach((w, k) => w.classList.toggle('on', k === 0));
    greetTimer = setInterval(() => { words[i].classList.remove('on'); i = (i + 1) % words.length; words[i].classList.add('on'); }, 2600);
  };

  /* ---------- Dynamic Island live activity ---------- */
  function updateIsland() {
    const pl = IOS.player;
    const inMusic = IOS.current && IOS.current.id === 'music';
    const live = !!(pl && pl.track && pl.playing && !inMusic);
    island.classList.toggle('live', live);
    island.classList.toggle('paused', !(pl && pl.playing));
    if (pl && pl.track) { const art = $('.il-art', island); art.style.background = `linear-gradient(135deg,${pl.track.c1},${pl.track.c2})`; }
  }
  IOS.updateIsland = updateIsland;

  /* ---------- Spotlight ---------- */
  function openSpot() {
    if (IOS.current || IOS.locked) return;
    spot.classList.add('on'); const inp = $('input', spot); inp.value = ''; renderSpot(''); setTimeout(() => inp.focus({ preventScroll: true }), 60);
  }
  function closeSpot(instant) { spot.classList.remove('on'); const i = $('input', spot); if (i) i.blur(); }
  function renderSpot(q) {
    q = q.trim().toLowerCase();
    const apps = Object.values(IOS.apps).filter(a => !q ? ['photos', 'maps', 'projects', 'messages'].includes(a.id) : a.name.toLowerCase().includes(q));
    const projs = q ? visible(D.PROJECTS).filter(p => (p.name + ' ' + p.subtitle + ' ' + p.tags.join(' ')).toLowerCase().includes(q)) : [];
    const places = q ? D.PLACES.filter(p => (p.name + ' ' + p.subtitle).toLowerCase().includes(q)) : [];
    let html = '';
    if (apps.length) html += `<h4>${q ? 'Applications' : 'Siri Suggestions'}</h4>` + apps.map(a => `<button class="spot-row" data-k="app" data-id="${a.id}"><span class="app-icon">${appIcon(a.icon)}</span><span><div class="t">${esc(a.name)}</div></span></button>`).join('');
    if (projs.length) html += '<h4>Projects</h4>' + projs.map(p => `<button class="spot-row" data-k="project" data-id="${p.id}"><span class="appico" style="width:40px;height:40px;--c1:${p.icon.c1};--c2:${p.icon.c2}">${ic(p.icon.glyph)}</span><span><div class="t">${esc(p.name)}</div><div class="s">${esc(p.subtitle)}</div></span></button>`).join('');
    if (places.length) html += '<h4>Places</h4>' + places.map(p => `<button class="spot-row" data-k="place" data-id="${p.id}"><span class="appico" style="width:40px;height:40px;border-radius:50%;--c1:#ff6b5e;--c2:#ff3b30">${ic('star')}</span><span><div class="t">${esc(p.name)}</div><div class="s">${esc(p.subtitle)}</div></span></button>`).join('');
    if (!html) html = `<div class="empty" style="color:#fff"><b style="color:#fff">No Results</b>for “${esc(q)}”</div>`;
    $('.spot-res', spot).innerHTML = html;
  }
  function initSpot() {
    spot.innerHTML = `<div class="spot-bar"><label class="spot-field">${ic('search')}<input type="search" placeholder="Search" autocomplete="off" aria-label="Search"></label><button class="spot-cancel">Cancel</button></div><div class="spot-res"></div>`;
    $('input', spot).addEventListener('input', e => renderSpot(e.target.value));
    $('.spot-cancel', spot).addEventListener('click', () => closeSpot());
    on(spot, 'click', '.spot-row', (e, b) => {
      const k = b.dataset.k, id = b.dataset.id; closeSpot();
      setTimeout(() => {
        if (k === 'app') IOS.open(id);
        if (k === 'project') IOS.open('projects', { project: id });
        if (k === 'place') IOS.open('maps', { place: id });
      }, 120);
    });
    // swipe down on home screen
    let st = null;
    home.addEventListener('pointerdown', e => { if (IOS.current || IOS.locked) return; st = { x: e.clientX, y: e.clientY }; });
    home.addEventListener('pointerup', e => {
      if (!st) return; const dy = (e.clientY - st.y) / IOS.scale, dx = (e.clientX - st.x) / IOS.scale; st = null;
      if (dy > 70 && Math.abs(dx) < dy * .6) { IOS._noClick = true; setTimeout(() => IOS._noClick = false, 50); openSpot(); }
    });
  }

  /* ---------- Page / Nav / Tabs ---------- */
  const truncate = s => (s && s.length > 12 ? 'Back' : s);
  const navBtn = r => {
    const b = el(`<button class="nb-btn ${r.cls || ''}" aria-label="${esc(r.label || r.text || r.icon || '')}">${r.icon ? ic(r.icon) : ''}${r.text ? `<span>${esc(r.text)}</span>` : ''}</button>`);
    if (r.on) b.addEventListener('click', e => r.on(e, b));
    return b;
  };

  class Page {
    constructor(nav, o) {
      this.nav = nav; this.o = o;
      const mode = o.mode || (o.title ? 'large' : 'inline');
      this.mode = mode;
      const prev = nav.top;
      this.el = el(`<section class="page ${o.grouped ? 'grouped' : ''} ${mode === 'inline' ? 'inline' : ''} ${o.cls || ''}">
        <div class="scroll"></div>
        <div class="navbar"><div class="nb-l"></div><div class="nb-t">${esc(o.title || '')}</div><div class="nb-r"></div></div>
        <div class="page-dim"></div></section>`);
      this.body = $('.scroll', this.el); this.dim = $('.page-dim', this.el);
      const L = $('.nb-l', this.el), R = $('.nb-r', this.el);
      if (o.left) o.left.forEach(r => L.append(navBtn(r)));
      else if (nav.stack.length > 0 && !o.noBack) {
        const label = o.backLabel != null ? o.backLabel : (prev ? (prev.o.backTitle || prev.o.title || '') : '');
        const b = el(`<button class="nb-btn back" aria-label="Back">${ic('chevL')}<span>${esc(truncate(label) || 'Back')}</span></button>`);
        b.addEventListener('click', () => nav.pop());
        L.append(b);
      }
      (o.right || []).forEach(r => R.append(navBtn(r)));
      if (mode === 'large') this.body.append(el(`<h1 class="large-title">${esc(o.title)}</h1>`));
      if (o.pb != null) this.body.style.setProperty('--pb', o.pb + 'px');
      const thr = o.threshold != null ? o.threshold : (mode === 'large' ? 34 : 2);
      if (mode !== 'inline') this.body.addEventListener('scroll', () => this.el.classList.toggle('scrolled', this.body.scrollTop > thr), { passive: true });
      if (o.build) o.build(this);
    }
    add(html) { this.body.insertAdjacentHTML('beforeend', html); return this; }
    on(type, sel, fn) { on(this.body, type, sel, fn); return this; }
    $(s) { return $(s, this.el); }
  }

  class Nav {
    constructor(win, host) {
      this.win = win; this.root = el('<div class="nav"></div>'); (host || win).append(this.root);
      this.stack = []; this.busy = false; this.enabled = true; this.onChange = null;
      this.initSwipe();
    }
    get top() { return this.stack[this.stack.length - 1]; }
    changed() {
      const t = this.top;
      if (this.enabled && t) { if (t.o.tone !== undefined || this.win._tone) IOS.setTone(this.win, t.o.tone || null); }
      this.onChange && this.onChange(this);
    }
    push(o, animate = true) {
      if (this.busy) return null;
      const prev = this.top, page = new Page(this, o);
      this.stack.push(page); this.root.append(page.el); this.changed();
      if (prev && animate) {
        this.busy = true; const d = dur(440);
        page.el.classList.add('moving');
        page.el.style.boxShadow = '-10px 0 30px rgba(0,0,0,.12)';
        page.el.animate([{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }], { duration: d, easing: EASE });
        prev.el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-30%)' }], { duration: d, easing: EASE, fill: 'forwards' });
        prev.dim.animate([{ opacity: 0 }, { opacity: .1 }], { duration: d, easing: EASE, fill: 'forwards' });
        setTimeout(() => { prev.el.getAnimations().forEach(a => a.cancel()); prev.dim.getAnimations().forEach(a => a.cancel()); prev.el.style.visibility = 'hidden'; page.el.style.boxShadow = ''; this.busy = false; }, d + 30);
      } else if (prev) prev.el.style.visibility = 'hidden';
      return page;
    }
    pop(animate = true) {
      if (this.busy || this.stack.length < 2) return;
      const page = this.stack.pop(), prev = this.top;
      prev.el.style.visibility = ''; this.changed();
      page.o.onPop && page.o.onPop();
      if (!animate) { page.el.remove(); return; }
      this.busy = true; const d = dur(420);
      page.el.style.boxShadow = '-10px 0 30px rgba(0,0,0,.12)';
      page.el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }], { duration: d, easing: EASE, fill: 'forwards' });
      prev.el.animate([{ transform: 'translateX(-30%)' }, { transform: 'translateX(0)' }], { duration: d, easing: EASE });
      prev.dim.animate([{ opacity: .1 }, { opacity: 0 }], { duration: d, easing: EASE });
      setTimeout(() => { page.el.remove(); this.busy = false; }, d + 20);
    }
    popToRoot() {
      while (this.stack.length > 1) { const p = this.stack.pop(); p.o.onPop && p.o.onPop(); p.el.remove(); }
      this.top.el.style.visibility = ''; this.top.body.scrollTo({ top: 0, behavior: 'smooth' }); this.changed();
    }
    initSwipe() {
      let st = null;
      const win = this.win;
      win.addEventListener('pointerdown', e => {
        if (!this.enabled || this.busy || this.stack.length < 2 || win.querySelector('.viewer,.np,.show')) return;
        const r = win.getBoundingClientRect();
        if ((e.clientX - r.left) / IOS.scale > 24) return;
        st = { x: e.clientX, y: e.clientY, dx: 0, lock: false, t: performance.now() };
      });
      window.addEventListener('pointermove', e => {
        if (!st) return;
        const dx = (e.clientX - st.x) / IOS.scale, dy = (e.clientY - st.y) / IOS.scale;
        if (!st.lock) { if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { st = null; return; } if (dx > 8) { st.lock = true; this.prevForSwipe = this.stack[this.stack.length - 2]; this.prevForSwipe.el.style.visibility = ''; } else return; }
        st.dx = Math.max(0, dx);
        const W = win.offsetWidth, top = this.top, prev = this.prevForSwipe;
        top.el.style.transform = `translateX(${st.dx}px)`; top.el.style.boxShadow = '-10px 0 30px rgba(0,0,0,.12)';
        prev.el.style.transform = `translateX(${-30 * (1 - st.dx / W)}%)`; prev.dim.style.opacity = String(.1 * (1 - st.dx / W));
      });
      const end = () => {
        if (!st) return; const d = st; st = null; if (!d.lock) return;
        const W = win.offsetWidth, top = this.top, prev = this.prevForSwipe, v = d.dx / (performance.now() - d.t);
        const done = d.dx > W * .4 || v > .5;
        const t = `transform .32s ${EASE}`;
        top.el.style.transition = t; prev.el.style.transition = t;
        if (done) {
          top.el.style.transform = 'translateX(100%)'; prev.el.style.transform = 'translateX(0)';
          setTimeout(() => { top.el.style.transition = prev.el.style.transition = ''; prev.el.style.transform = ''; prev.dim.style.opacity = ''; this.stack.pop(); top.o.onPop && top.o.onPop(); top.el.remove(); this.changed(); }, 330);
        } else {
          top.el.style.transform = ''; prev.el.style.transform = 'translateX(-30%)'; prev.dim.style.opacity = '.1';
          setTimeout(() => { top.el.style.transition = prev.el.style.transition = ''; top.el.style.boxShadow = ''; prev.el.style.transform = ''; prev.dim.style.opacity = ''; prev.el.style.visibility = 'hidden'; }, 330);
        }
      };
      window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
    }
  }

  class Tabs {
    constructor(win, tabs, o = {}) {
      this.win = win; this.tabs = tabs; this.navs = {}; this.cur = null;
      win.classList.add('has-tabs');
      this.panes = el('<div class="tabpanes"></div>'); this.panes.style.cssText = 'position:absolute;inset:0';
      win.append(this.panes);
      this.bar = el(`<nav class="tabbar" role="tablist">${tabs.map(t => `<button class="tab" role="tab" data-tab="${t.id}">${ic(t.icon)}<span>${esc(t.label)}</span></button>`).join('')}</nav>`);
      win.append(this.bar);
      on(this.bar, 'click', '.tab', (e, b) => this.select(b.dataset.tab));
      this.select(o.start || tabs[0].id);
    }
    select(id) {
      if (this.cur === id) { const n = this.navs[id]; if (n) { n.stack.length > 1 ? n.popToRoot() : n.top.body.scrollTo({ top: 0, behavior: 'smooth' }); } return; }
      const t = this.tabs.find(x => x.id === id);
      if (!this.navs[id]) {
        const pane = el('<div class="tabpane"></div>'); this.panes.append(pane);
        const nav = new Nav(this.win, pane); nav.pane = pane; this.navs[id] = nav;
        nav.onChange = n => { if (this.cur === id) this.win.classList.toggle('tb-hidden', !!(n.top && n.top.o.hideTabs)); };
        nav.push(t.root(nav), false);
      }
      Object.entries(this.navs).forEach(([k, n]) => { const act = k === id; n.pane.style.display = act ? '' : 'none'; n.enabled = act; });
      this.cur = id;
      $$('.tab', this.bar).forEach(b => b.classList.toggle('on', b.dataset.tab === id));
      const nav = this.navs[id]; this.win.classList.toggle('tb-hidden', !!(nav.top && nav.top.o.hideTabs)); nav.changed();
      this.onSelect && this.onSelect(id);
    }
    get nav() { return this.navs[this.cur]; }
  }
  IOS.Page = Page; IOS.Nav = Nav; IOS.Tabs = Tabs;

  /* ---------- mouse-drag support for horizontal scrollers ---------- */
  IOS.dragScroll = function (sc) {
    let st = null;
    sc.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; st = { x: e.clientX, l: sc.scrollLeft, moved: false }; });
    window.addEventListener('pointermove', e => { if (!st) return; const dx = e.clientX - st.x; if (Math.abs(dx) > 4 && !st.moved) { st.moved = true; sc.classList.add('drag'); } if (st.moved) sc.scrollLeft = st.l - dx / IOS.scale; });
    window.addEventListener('pointerup', () => {
      if (!st) return; const s = st; st = null; if (!s.moved) return;
      const w = sc.clientWidth, i = Math.round(sc.scrollLeft / w);
      sc.classList.remove('drag'); sc.scrollTo({ left: i * w, behavior: 'smooth' });
      sc.dataset.justDragged = '1'; setTimeout(() => delete sc.dataset.justDragged, 60);
    });
  };

  /* ---------- boot ---------- */
  IOS.boot = async function () {
    screen = $('#screen');
    screen.innerHTML = `<div class="wallpaper"></div>
      <div class="layer home" id="home"></div>
      <div class="windows" id="windows"></div>
      <div class="layer lock" id="lock"></div>
      <div class="layer spot" id="spot"></div>
      <div class="statusbar" id="statusbar"><div class="sb-cell l"><span class="sb-time"></span></div><div class="sb-gap"></div><div class="sb-cell r"></div></div>
      <div class="island" id="island" role="button" aria-label="Now playing"><span class="il-art"></span><span class="il-bars"><i></i><i></i><i></i><i></i></span></div>
      <div class="hi-zone" id="hiZone"></div><div class="hi" id="hi"></div>`;
    home = $('#home'); windows = $('#windows'); lock = $('#lock'); island = $('#island'); statusbar = $('#statusbar'); hi = $('#hi'); hiZone = $('#hiZone'); spot = $('#spot');
    fit(); window.addEventListener('resize', fit);
    IOS.probePhotos();
    buildHome(); buildLock(); initSpot(); initHiZone();
    IOS.applySettings(); tickClock(); setInterval(tickClock, 5000);
    island.addEventListener('click', () => { if (island.classList.contains('live') && !IOS.locked) IOS.open('music'); });
    const power = $('.btn-hw.r'); if (power) { power.title = 'Lock'; power.addEventListener('click', IOS.relock); }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { if (spot.classList.contains('on')) closeSpot(); else if (IOS.current) goHome(); }
    });
    document.body.classList.add('ready');
  };
})();
