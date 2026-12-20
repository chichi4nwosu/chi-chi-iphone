/* apps-media.js — Photos, Camera, Maps, Music (+ the shared photo viewer & slideshow) */
(function () {
  const IOS = window.IOS, D = IOS.D;
  const { $, $$, esc, el, on, clamp, EASE, dur, store, visible, fmtDate, parseDate, mmss, ic } = IOS.h;
  const { Tabs, Nav } = IOS;

  /* ===================================================================
     Shared helpers
     =================================================================== */
  const favs = new Set(store.get('favs', []));
  const saveFavs = () => store.set('favs', [...favs]);
  const sub = p => [p.place, fmtDate(p.date)].filter(Boolean).join(' · ');

  function toast(win, msg) {
    const t = el(`<div style="position:absolute;left:50%;bottom:110px;transform:translateX(-50%) translateY(10px);background:rgba(40,40,44,.88);backdrop-filter:blur(20px);color:#fff;padding:10px 18px;border-radius:20px;font-size:14px;font-weight:500;opacity:0;transition:all .3s;z-index:200;white-space:nowrap;pointer-events:none">${esc(msg)}</div>`);
    win.append(t); requestAnimationFrame(() => { t.style.opacity = 1; t.style.transform = 'translateX(-50%)'; });
    setTimeout(() => { t.style.opacity = 0; setTimeout(() => t.remove(), 300); }, 1800);
  }
  function rectIn(node, host) {
    const r = node.getBoundingClientRect(), hr = host.getBoundingClientRect(), s = IOS.scale;
    return { x: (r.left - hr.left) / s, y: (r.top - hr.top) / s, w: r.width / s, h: r.height / s };
  }
  function zoomFrom(node, rect, host, radius = 6) {
    const W = host.offsetWidth, H = host.offsetHeight, k = rect.w / W;
    const cx = rect.x + rect.w / 2, cy = rect.y + rect.h / 2, inset = (H - W) / 2;
    return node.animate([
      { transform: `translate(${cx - k * W / 2}px,${cy - k * H / 2}px) scale(${k})`, clipPath: `inset(${inset}px 0px ${inset}px 0px round ${radius / k}px)` },
      { transform: 'translate(0px,0px) scale(1)', clipPath: 'inset(0px 0px 0px 0px round 0px)' }
    ], { duration: dur(420), easing: EASE });
  }
  IOS.media = { toast, rectIn, zoomFrom };

  /* ===================================================================
     Photo viewer (swipe, keyboard, favorites, info, slideshow)
     =================================================================== */
  function openViewer(win, items, start, o = {}) {
    if (!items.length) return;
    const prevTone = win._tone || null;
    const v = el(`<div class="viewer">
      <div class="v-top"><button class="nb-btn back" data-a="close" aria-label="Back">${ic('chevL')}<span>${esc(o.backLabel || 'Back')}</span></button><div class="ttl"><b></b><small></small></div><div style="width:70px"></div></div>
      <div class="v-track"></div>
      <button class="v-arrow l" data-a="prev" aria-label="Previous photo">${ic('chevL')}</button><button class="v-arrow r" data-a="next" aria-label="Next photo">${ic('chevR')}</button>
      <div class="v-bot"><button data-a="share" aria-label="Share">${ic('share')}</button><button class="fav" data-a="fav" aria-label="Favorite">${ic('heart')}</button><button data-a="info" aria-label="Info">${ic('info')}</button><button data-a="slide" aria-label="Slideshow">${ic('playCircle')}</button></div>
      <div class="info-sheet"></div></div>`);
    const track = $('.v-track', v);
    track.innerHTML = items.map(p => {
      const [a, b] = IOS.palette(p);
      return `<div class="v-slide"><div class="v-img" style="--c1:${a};--c2:${b}"><div class="ph-msg">${ic('photo')}Add <b>${esc(p.src)}</b><br>to show this photo here.</div><img src="${esc(p.src)}" alt="${esc(p.title)}" onload="this.parentNode.classList.add('ok')" onerror="IOS.imgFix(this)"></div></div>`;
    }).join('');
    win.append(v);
    IOS.dragScroll(track);
    let idx = clamp(start, 0, items.length - 1), closing = false;
    const W = () => track.clientWidth;
    track.scrollLeft = idx * W();

    function sync() {
      const p = items[idx];
      $('.ttl b', v).textContent = p.title; $('.ttl small', v).textContent = sub(p);
      $('.fav', v).classList.toggle('on', favs.has(p.id));
      $('.fav', v).innerHTML = favs.has(p.id) ? ic('heartFill') : ic('heart');
      $('.v-arrow.l', v).classList.toggle('off', idx === 0); $('.v-arrow.r', v).classList.toggle('off', idx === items.length - 1);
    }
    sync();
    let raf; track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const i = clamp(Math.round(track.scrollLeft / W()), 0, items.length - 1); if (i !== idx) { idx = i; sync(); } }); }, { passive: true });
    const go = i => { i = clamp(i, 0, items.length - 1); track.scrollTo({ left: i * W(), behavior: 'smooth' }); };

    const sheet = $('.info-sheet', v);
    function showInfo() {
      const p = items[idx];
      sheet.innerHTML = `<div class="grabber"></div><h3>${esc(p.title)}</h3><p>${esc(sub(p) || 'No location or date added')}</p>
        <div class="group"><div class="cell"><div class="grow">Albums</div><span class="val">${esc((p.albums || []).join(', ') || '—')}</span></div>
        <div class="cell"><div class="grow">File</div><span class="val">${esc(p.src.split('/').pop())}</span></div>
        <div class="cell"><div class="grow">Position</div><span class="val">${idx + 1} of ${items.length}</span></div></div>`;
      sheet.classList.add('on');
    }
    function close() {
      if (closing) return; closing = true;
      document.removeEventListener('keydown', key, true);
      IOS.setTone(win, prevTone);
      const a = v.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.94)' }], { duration: dur(240), easing: EASE, fill: 'forwards' });
      a.onfinish = () => { v.remove(); o.onClose && o.onClose(); };
    }
    function key(e) { if (e.key === 'ArrowRight') go(idx + 1); else if (e.key === 'ArrowLeft') go(idx - 1); else if (e.key === 'Escape') { e.stopPropagation(); close(); } }
    document.addEventListener('keydown', key, true);

    on(v, 'click', '[data-a]', (e, b) => {
      const a = b.dataset.a, p = items[idx];
      if (a === 'close') close();
      if (a === 'prev') go(idx - 1);
      if (a === 'next') go(idx + 1);
      if (a === 'fav') { favs.has(p.id) ? favs.delete(p.id) : favs.add(p.id); saveFavs(); sync(); }
      if (a === 'info') sheet.classList.contains('on') ? sheet.classList.remove('on') : showInfo();
      if (a === 'slide') startSlideshow(win, items, idx, { onClose: () => IOS.setTone(win, v.classList.contains('dark') ? 'light' : prevTone) });
      if (a === 'share') {
        const data = { title: p.title, text: `${p.title}${p.place ? ' — ' + p.place : ''}`, url: location.href };
        if (navigator.share) navigator.share(data).catch(() => { }); else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(() => toast(win, 'Link copied'), () => toast(win, 'Sharing isn’t available here')); else toast(win, 'Sharing isn’t available here');
      }
    });
    on(sheet, 'click', '.grabber', () => sheet.classList.remove('on'));
    track.addEventListener('click', e => {
      if (track.dataset.justDragged) return;
      if (sheet.classList.contains('on')) { sheet.classList.remove('on'); return; }
      const dark = v.classList.toggle('dark'); v.classList.toggle('chrome-off', dark);
      IOS.setTone(win, dark ? 'light' : prevTone);
    });
    // zoom-in from thumbnail
    if (o.from) { const r = rectIn(o.from, win); zoomFrom(v, r, win, 4); } else v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur(250) });
    return { close };
  }

  function startSlideshow(win, items, start, o = {}) {
    if (!items.length) return;
    const s = el(`<div class="show idle"><div class="bar"></div><button class="done">Done</button><div class="shade"></div><div class="cap"><b></b><small></small></div></div>`);
    win.append(s);
    const prevTone = win._tone || null; IOS.setTone(win, 'light');
    let i = clamp(start, 0, items.length - 1), timer, idleT, alive = true;
    const STEP = 4800;
    function layer(p) {
      const [a, b] = IOS.palette(p);
      return el(`<div class="layer-img" style="--c1:${a};--c2:${b};--ox:${30 + Math.random() * 40}%;--oy:${30 + Math.random() * 40}%"><img src="${esc(p.src)}" alt="" onerror="IOS.imgFix(this)"></div>`);
    }
    function show() {
      const p = items[i], L = layer(p); s.insertBefore(L, $('.shade', s));
      void L.offsetWidth; L.classList.add('on');
      $$('.layer-img', s).forEach(o2 => { if (o2 !== L) { o2.classList.remove('on'); setTimeout(() => o2.remove(), 1300); } });
      $('.cap b', s).textContent = p.title; $('.cap small', s).textContent = sub(p);
      const bar = $('.bar', s); bar.getAnimations().forEach(a => a.cancel());
      bar.animate([{ width: '0%' }, { width: '100%' }], { duration: STEP, easing: 'linear', fill: 'forwards' });
      timer = setTimeout(() => { i = (i + 1) % items.length; show(); }, STEP);
    }
    function wake() { s.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => s.classList.add('idle'), 2600); }
    function end() {
      if (!alive) return; alive = false; clearTimeout(timer); clearTimeout(idleT);
      document.removeEventListener('keydown', key, true);
      const a = s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur(300), fill: 'forwards' });
      IOS.setTone(win, prevTone);
      a.onfinish = () => { s.remove(); o.onClose && o.onClose(); };
    }
    function key(e) { if (e.key === 'Escape') { e.stopPropagation(); end(); } }
    document.addEventListener('keydown', key, true);
    $('.done', s).addEventListener('click', e => { e.stopPropagation(); end(); });
    s.addEventListener('click', () => s.classList.contains('idle') ? wake() : s.classList.add('idle'));
    s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur(300) });
    show(); wake();
  }
  IOS.media.openViewer = openViewer; IOS.media.startSlideshow = startSlideshow;

  /* ===================================================================
     PHOTOS
     =================================================================== */
  IOS.register({
    id: 'photos', name: 'Photos', icon: 'photos',
    create(win, args) {
      const openAt = (items, i, node, back) => openViewer(win, items, i, { from: node, backLabel: back });
      const gridHTML = items => `<div class="pgrid">${items.map((p, i) => IOS.tile(p, { attrs: `data-i="${i}"`, inner: favs.has(p.id) ? ic('heartFill').replace('class="ic"', 'class="ic heart-badge"') : '' })).join('')}</div>`;
      const wireGrid = (pg, items, back) => pg.on('click', '.ph[data-i]', (e, t) => openAt(items, +t.dataset.i, t, back));
      const emptyHTML = `<div class="empty"><b>No Photos</b>Add pictures to assets/photos and list them in js/data.js.</div>`;

      function gridPage(nav, title, items) {
        return { title, pb: 100, hideTabs: false, build(pg) { pg.add(items.length ? `<div style="padding-top:4px">${gridHTML(items)}</div><div class="ph-count"><b>${items.length} Photo${items.length === 1 ? '' : 's'}</b></div>` : emptyHTML); wireGrid(pg, items, title); } };
      }
      const albumsList = () => {
        const all = IOS.photos(), names = [...new Set(all.flatMap(p => p.albums || []))].sort();
        const out = [{ name: 'Recents', items: all }];
        const fv = all.filter(p => favs.has(p.id)); if (fv.length) out.push({ name: 'Favorites', items: fv });
        names.forEach(n => out.push({ name: n, items: all.filter(p => (p.albums || []).includes(n)) }));
        return out;
      };
      const placePhotos = pl => { const ok = new Set(IOS.photos().map(p => p.id)); return pl.photos.map(IOS.photo).filter(p => p && ok.has(p.id)); };

      /* Library */
      const library = nav => ({
        title: 'Library', pb: 170, build(pg) {
          const items = IOS.photos(); let mode = 'all';
          const holder = el('<div></div>'); pg.body.append(holder);
          const seg = el(`<div class="seg ph-seg">${['Years', 'Months', 'Days', 'All'].map(m => `<button data-m="${m.toLowerCase()}" class="${m === 'All' ? 'on' : ''}">${m}</button>`).join('')}</div>`);
          pg.el.append(seg);
          const fmts = { days: d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }), months: d => d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }), years: d => String(d.getFullYear()) };
          function render() {
            if (!items.length) { holder.innerHTML = emptyHTML; return; }
            if (mode === 'all') { holder.innerHTML = gridHTML(items) + `<div class="ph-count"><b>${items.length} Photo${items.length === 1 ? '' : 's'}</b></div>`; return; }
            const groups = new Map();
            items.forEach((p, i) => { const d = parseDate(p.date); const k = d && !isNaN(d) ? fmts[mode](d) : 'Undated'; if (!groups.has(k)) groups.set(k, []); groups.get(k).push([p, i]); });
            holder.innerHTML = [...groups].map(([k, arr]) => `<div class="group-h">${esc(k)}</div><div class="pgrid ${mode === 'years' ? 'two' : ''}">${arr.map(([p, i]) => IOS.tile(p, { attrs: `data-i="${i}"` })).join('')}</div>`).join('') + `<div class="ph-count"><b>${items.length} Photo${items.length === 1 ? '' : 's'}</b></div>`;
          }
          render();
          on(seg, 'click', 'button', (e, b) => { mode = b.dataset.m; $$('button', seg).forEach(x => x.classList.toggle('on', x === b)); render(); });
          on(holder, 'click', '.ph[data-i]', (e, t) => openAt(items, +t.dataset.i, t, 'Library'));
        }
      });

      /* For You */
      const forYou = nav => ({
        title: 'For You', pb: 100, build(pg) {
          const mems = D.PLACES.map(pl => ({ pl, items: placePhotos(pl) })).filter(m => m.items.length);
          if (!mems.length) { pg.add(emptyHTML); return; }
          pg.add(`<div class="group-h" style="padding-top:0">Memories</div>` + mems.map((m, k) => {
            const p = m.items[0];
            return `<button class="mem-card" data-k="${k}"><div style="position:absolute;inset:0">${IOS.tile(p, { tag: 'div' })}</div><div class="mc-t"><small>${esc(m.pl.kind === 'travel' ? 'Trip' : 'Memories')}</small><b>${esc(m.pl.name)}</b></div></button>`;
          }).join(''));
          pg.on('click', '.mem-card', (e, b) => startSlideshow(win, mems[+b.dataset.k].items, 0));
        }
      });

      /* Albums */
      const albums = nav => ({
        title: 'Albums', pb: 100, build(pg) {
          const list = albumsList(), places = D.PLACES.map(pl => ({ name: pl.name, items: placePhotos(pl) })).filter(x => x.items.length);
          const cell = (a, k, kind) => `<button data-k="${k}" data-kind="${kind}">${IOS.tile(a.items[0] || IOS.photos()[0] || D.PHOTOS[0], { tag: 'div' })}<b>${esc(a.name)}</b><small>${a.items.length}</small></button>`;
          pg.add(`<div class="group-h" style="padding-top:0">My Albums</div><div class="album-grid">${list.map((a, k) => cell(a, k, 'album')).join('')}</div>` +
            (places.length ? `<div class="group-h" style="padding-top:26px">Places</div><div class="album-grid">${places.map((a, k) => cell(a, k, 'place')).join('')}</div>` : ''));
          pg.on('click', '[data-k]', (e, b) => { const a = (b.dataset.kind === 'album' ? list : places)[+b.dataset.k]; nav.push(gridPage(nav, a.name, a.items)); });
        }
      });

      /* Search */
      const search = nav => ({
        title: 'Search', pb: 100, build(pg) {
          pg.add(`<label class="searchfield">${ic('search')}<input type="search" placeholder="Photos, People, Places…" aria-label="Search photos"></label><div class="res"></div>`);
          const res = $('.res', pg.el), inp = $('input', pg.el), all = IOS.photos();
          function render() {
            const q = inp.value.trim().toLowerCase();
            if (!q) {
              const list = albumsList();
              res.innerHTML = `<div class="group-h">Albums</div><div class="group" style="margin-bottom:12px">${list.map((a, k) => `<button class="cell" data-k="${k}"><div class="grow">${esc(a.name)}</div><span class="val">${a.items.length}</span><span class="chev">${ic('chevR')}</span></button>`).join('')}</div>`;
              return;
            }
            const hits = all.filter(p => (p.title + ' ' + p.place + ' ' + (p.albums || []).join(' ')).toLowerCase().includes(q));
            res.innerHTML = hits.length ? `<div class="group-h">Photos</div>${gridHTML(hits)}` : `<div class="empty"><b>No Results</b>for “${esc(inp.value)}”</div>`;
            res._hits = hits;
          }
          render(); inp.addEventListener('input', render);
          on(res, 'click', '[data-k]', (e, b) => { const a = albumsList()[+b.dataset.k]; nav.push(gridPage(nav, a.name, a.items)); });
          on(res, 'click', '.ph[data-i]', (e, t) => openAt(res._hits, +t.dataset.i, t, 'Search'));
        }
      });

      const tabs = new Tabs(win, [
        { id: 'library', label: 'Library', icon: 'photo', root: library },
        { id: 'foryou', label: 'For You', icon: 'forYou', root: forYou },
        { id: 'albums', label: 'Albums', icon: 'albums', root: albums },
        { id: 'search', label: 'Search', icon: 'search', root: search }
      ]);
      return { tabs };
    }
  });

  /* ===================================================================
     CAMERA
     =================================================================== */
  IOS.register({
    id: 'camera', name: 'Camera', icon: 'camera',
    create(win) {
      win._tone = 'light'; win.style.background = '#000';
      const MODES = [{ id: 'video', label: 'Video', album: 'Life' }, { id: 'photo', label: 'Photo', album: null }, { id: 'portrait', label: 'Portrait', album: 'People' }, { id: 'pano', label: 'Pano', album: 'Travel' }];
      let mode = 'photo', idx = 0, zoom = 1, flash = false, grid = false, items = [];
      const ZOOM = { .5: 1, 1: 1.15, 2: 2.1 };
      win.innerHTML = `<div class="cam">
        <div class="cam-top"><button id="cFlash" aria-label="Flash">${ic('bolt')}</button><div></div><button id="cGrid" aria-label="Grid">${ic('grid4')}</button></div>
        <div class="vf" id="vf"><div class="vf-label"><span></span></div><div class="vf-track"></div>
          <div class="vf-zoom"><button data-z=".5">.5</button><button data-z="1" class="on">1×</button><button data-z="2">2</button></div>
          <div class="focus"></div></div>
        <div class="cam-modes"><div class="cam-modes-in">${MODES.map(m => `<button data-m="${m.id}" class="${m.id === 'photo' ? 'on' : ''}">${m.label}</button>`).join('')}</div></div>
        <div class="cam-bar"><button class="cam-thumb" id="cThumb" aria-label="Open Photos"></button><button class="shutter" id="cShutter" aria-label="Take photo"></button><button class="cam-flip" id="cFlip" aria-label="Flip camera">${ic('flip')}</button></div>
        <div class="cam-flash"></div></div>`;
      const vf = $('#vf', win), track = $('.vf-track', win), thumb = $('#cThumb', win);
      const gridOverlay = el(`<div style="position:absolute;inset:0;pointer-events:none;z-index:2;opacity:0;transition:opacity .2s;background:linear-gradient(90deg,transparent 33.2%,rgba(255,255,255,.45) 33.3%,transparent 33.5%,transparent 66.5%,rgba(255,255,255,.45) 66.6%,transparent 66.8%),linear-gradient(0deg,transparent 33.2%,rgba(255,255,255,.45) 33.3%,transparent 33.5%,transparent 66.5%,rgba(255,255,255,.45) 66.6%,transparent 66.8%)"></div>`);
      vf.append(gridOverlay);

      function buildItems() {
        const all = IOS.photos(), m = MODES.find(x => x.id === mode);
        items = m.album ? all.filter(p => (p.albums || []).includes(m.album)) : all;
        if (!items.length) items = all;
        idx = clamp(idx, 0, Math.max(0, items.length - 1));
        track.innerHTML = items.length ? items.map(p => `<div class="vf-slide">${IOS.tile(p, { tag: 'div' })}</div>`).join('') : `<div class="vf-slide" style="display:grid;place-items:center;color:#8e8e93;text-align:center;padding:40px">Photos you add appear here as you flip through the viewfinder.</div>`;
        $$('.vf-slide .ph', win).forEach(n => n.style.transform = `scale(${ZOOM[zoom]})`);
        place(false);
      }
      function place(anim = true) {
        track.style.transition = anim ? '' : 'none';
        track.style.transform = `translateX(${-idx * vf.clientWidth}px)`;
        const p = items[idx]; $('.vf-label span', win).textContent = p ? `${p.title}${p.place ? ' · ' + p.place : ''}` : '';
        $('.vf-label', win).style.display = p ? '' : 'none';
        if (!anim) void track.offsetWidth;
      }
      function setThumb(p) { if (!p) { thumb.innerHTML = ''; return; } thumb.innerHTML = IOS.tile(p, { tag: 'div' }); }
      function centerModes() {
        const inner = $('.cam-modes-in', win), b = $(`[data-m="${mode}"]`, inner);
        inner.style.transform = `translateX(${-(b.offsetLeft + b.offsetWidth / 2)}px)`;
        $$('button', inner).forEach(x => x.classList.toggle('on', x === b));
        vf.style.setProperty('--vig', mode === 'portrait' ? 1 : 0);
      }
      buildItems(); setThumb(items[0]);
      requestAnimationFrame(() => { centerModes(); place(false); });

      on(win, 'click', '.cam-modes button', (e, b) => { mode = b.dataset.m; idx = 0; buildItems(); centerModes(); vf.animate([{ filter: 'blur(10px)' }, { filter: 'blur(0)' }], { duration: dur(320) }); });
      on(win, 'click', '.vf-zoom button', (e, b) => { zoom = +b.dataset.z; $$('.vf-zoom button', win).forEach(x => x.classList.toggle('on', x === b)); $$('.vf-slide .ph', win).forEach(n => n.style.transform = `scale(${ZOOM[zoom]})`); $$('.vf-zoom button', win).forEach(x => x.textContent = x.dataset.z === '.5' ? '.5' : (x === b ? x.dataset.z + '×' : x.dataset.z)); });
      $('#cFlash', win).addEventListener('click', e => { flash = !flash; e.currentTarget.classList.toggle('on', flash); });
      $('#cGrid', win).addEventListener('click', e => { grid = !grid; e.currentTarget.classList.toggle('on', grid); gridOverlay.style.opacity = grid ? 1 : 0; });
      $('#cShutter', win).addEventListener('click', () => {
        const f = $('.cam-flash', win); f.style.animationDuration = flash ? '.6s' : '.28s'; f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
        setThumb(items[idx]); thumb.classList.remove('pop'); void thumb.offsetWidth; thumb.classList.add('pop');
      });
      thumb.addEventListener('click', () => IOS.open('photos', {}, thumb));
      let flipped = 0;
      $('#cFlip', win).addEventListener('click', e => {
        flipped += 180; e.currentTarget.style.transform = `rotate(${flipped}deg)`;
        vf.animate([{ filter: 'blur(0)', transform: 'scale(1)' }, { filter: 'blur(16px)', transform: 'scale(1.05)', offset: .5 }, { filter: 'blur(0)', transform: 'scale(1)' }], { duration: dur(560), easing: 'ease-in-out' });
        setTimeout(() => { if (items.length) { idx = (idx + 1) % items.length; place(false); } }, 260);
      });
      // swipe the viewfinder + tap to focus
      let st = null;
      vf.addEventListener('pointerdown', e => { if (e.target.closest('.vf-zoom')) return; st = { x: e.clientX, y: e.clientY, dx: 0, rect: vf.getBoundingClientRect() }; vf.setPointerCapture(e.pointerId); track.style.transition = 'none'; });
      vf.addEventListener('pointermove', e => {
        if (!st) return; st.dx = (e.clientX - st.x) / IOS.scale;
        let off = st.dx; if ((idx === 0 && off > 0) || (idx === items.length - 1 && off < 0)) off *= .3;
        track.style.transform = `translateX(${-idx * vf.clientWidth + off}px)`;
      });
      const end = e => {
        if (!st) return; const d = st; st = null; track.style.transition = '';
        if (Math.abs(d.dx) < 6) {
          const fo = $('.focus', win), s = IOS.scale; fo.style.left = ((e.clientX - d.rect.left) / s - 38) + 'px'; fo.style.top = ((e.clientY - d.rect.top) / s - 38) + 'px';
          fo.classList.remove('go'); void fo.offsetWidth; fo.classList.add('go');
        } else if (d.dx < -50 && idx < items.length - 1) idx++; else if (d.dx > 50 && idx > 0) idx--;
        place(true);
      };
      vf.addEventListener('pointerup', end); vf.addEventListener('pointercancel', end);
      const key = e => { if (!IOS.current || IOS.current.id !== 'camera') return; if (e.key === 'ArrowRight' && idx < items.length - 1) { idx++; place(true); } if (e.key === 'ArrowLeft' && idx > 0) { idx--; place(true); } if (e.key === ' ') { e.preventDefault(); $('#cShutter', win).click(); } };
      document.addEventListener('keydown', key);
      return { onClose() { document.removeEventListener('keydown', key); } };
    }
  });

  /* ===================================================================
     MAPS
     =================================================================== */
  const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
  const KIND = { school: 'cap', home: 'star', travel: 'plane' }, KCOL = { school: '#ff9500', home: '#ff3b30', travel: '#007aff' };

  IOS.register({
    id: 'maps', name: 'Maps', icon: 'maps',
    create(win, args) {
      win.style.background = '#05070f';
      win.innerHTML = `<div class="mapwrap"><div id="mapEl"></div></div><div class="map-attr"></div>
        <div class="map-ctl"><button id="mSat" aria-label="Map style">${ic('layersMap')}</button><button id="mFit" aria-label="Show all places">${ic('fit')}</button></div>
        <div class="msheet"><div class="grab" id="mGrab"><i></i></div><div class="ms-body"></div></div>`;
      const mapEl = $('#mapEl', win), sheet = $('.msheet', win), body = $('.ms-body', win), attr = $('.map-attr', win);
      const H = win.offsetHeight, TOP = IOS.h.$('#statusbar').offsetHeight || 59;
      const det = { s: 150, m: Math.round(H * .46), l: H - TOP - 24 };
      let cur = 'm', sel = null, sat = true, map = null; const markers = {};
      const ok = new Set(IOS.photos().map(p => p.id));
      const pPhotos = pl => pl.photos.map(IOS.photo).filter(p => p && ok.has(p.id));

      /* ----- map ----- */
      const pinHTML = pl => `<div class="pin k-${pl.kind}"><div class="bub">${ic(KIND[pl.kind] || 'star')}</div></div>`;
      const ATTR_SAT = 'Imagery © Esri, Maxar, Earthstar Geographics', ATTR_STD = 'Map © Esri, HERE, Garmin, OpenStreetMap contributors';
      if (window.maplibregl) {
        try {
          map = new maplibregl.Map({
            container: mapEl, attributionControl: false, center: [-60, 22], zoom: 1.15, maxPitch: 60,
            style: {
              version: 8, projection: { type: 'globe' },
              sources: {
                sat: { type: 'raster', tiles: [ESRI + 'World_Imagery/MapServer/tile/{z}/{y}/{x}'], tileSize: 256, maxzoom: 18 },
                std: { type: 'raster', tiles: [ESRI + 'World_Street_Map/MapServer/tile/{z}/{y}/{x}'], tileSize: 256, maxzoom: 18 }
              },
              layers: [{ id: 'std', type: 'raster', source: 'std', layout: { visibility: 'none' } }, { id: 'sat', type: 'raster', source: 'sat' }]
            }
          });
          attr.textContent = ATTR_SAT;
          map.jumpTo({ center: [-60, 22], zoom: 1.15, padding: { bottom: det.m, top: TOP } });
          D.PLACES.forEach(pl => {
            const e = document.createElement('div'); e.style.cssText = 'width:34px;height:44px;cursor:pointer';
            e.innerHTML = pinHTML(pl); e.setAttribute('role', 'button'); e.setAttribute('aria-label', pl.name);
            e.addEventListener('click', ev => { ev.stopPropagation(); selectPlace(pl.id); });
            markers[pl.id] = new maplibregl.Marker({ element: e, anchor: 'bottom' }).setLngLat([pl.coords[1], pl.coords[0]]).addTo(map);
          });
        } catch (err) { map = null; Object.keys(markers).forEach(k => delete markers[k]); buildFallback(); }
      } else buildFallback();
      function buildFallback() {
        mapEl.className = 'map-fallback';
        mapEl.innerHTML = `<div class="fb-note">Map tiles need an internet connection</div>` + D.PLACES.map(pl => {
          const x = ((pl.coords[1] + 180) / 360) * 100, y = ((75 - pl.coords[0]) / 135) * 100;
          return `<button class="fb-pin" data-id="${pl.id}" style="left:${x}%;top:${y}%" aria-label="${esc(pl.name)}">${pinHTML(pl)}</button>`;
        }).join('');
        on(mapEl, 'click', '.fb-pin', (e, b) => selectPlace(b.dataset.id));
        attr.textContent = '';
      }
      const pinEl = id => (markers[id] ? $('.pin', markers[id].getElement()) : $(`.fb-pin[data-id="${id}"] .pin`, mapEl));
      const setSel = id => D.PLACES.forEach(p => { const e = pinEl(p.id); e && e.classList.toggle('sel', p.id === id); });
      const fitAll = (anim = true) => {
        if (!map) return;
        map.flyTo({ center: [-60, 22], zoom: 1.15, padding: { bottom: det.m, top: TOP }, duration: anim ? 2200 : 0, essential: true });
      };

      /* ----- sheet ----- */
      function setDet(k, anim = true) {
        cur = k; sheet.classList.remove('drag'); sheet.style.height = det[k] + 'px';
        const sc = $('.ms-scroll', body); if (sc) sc.style.overflowY = k === 'l' ? 'auto' : 'hidden';
      }
      sheet.style.height = det.m + 'px';
      let gs = null;
      const gstart = e => { if (!e.target.closest('#mGrab,.ms-head,.pc-head')) return; if (e.target.closest('input,button')) return; gs = { y: e.clientY, h: sheet.offsetHeight, t: performance.now(), dy: 0 }; sheet.classList.add('drag'); sheet.setPointerCapture(e.pointerId); };
      sheet.addEventListener('pointerdown', gstart);
      sheet.addEventListener('pointermove', e => { if (!gs) return; gs.dy = (e.clientY - gs.y) / IOS.scale; sheet.style.height = clamp(gs.h - gs.dy, det.s - 24, det.l) + 'px'; });
      const gend = () => {
        if (!gs) return; const g = gs; gs = null; const v = g.dy / (performance.now() - g.t), h = g.h - g.dy, order = ['s', 'm', 'l'];
        let k = order.reduce((a, b) => Math.abs(det[b] - h) < Math.abs(det[a] - h) ? b : a, 's');
        if (v < -.5) k = order[Math.min(2, order.indexOf(cur) + 1)]; else if (v > .5) k = order[Math.max(0, order.indexOf(cur) - 1)];
        setDet(k);
      };
      sheet.addEventListener('pointerup', gend); sheet.addEventListener('pointercancel', gend);

      /* ----- list view ----- */
      function showList() {
        sel = null; setSel(null);
        body.innerHTML = `<div class="ms-head"><label class="searchfield" style="margin-bottom:10px">${ic('search')}<input type="search" placeholder="Search Maps" aria-label="Search Maps"></label></div><div class="ms-scroll"><div class="sect-h" style="padding-top:4px">My Places</div><div class="rows"></div></div>`;
        const rows = $('.rows', body), inp = $('input', body);
        const draw = q => {
          q = (q || '').toLowerCase();
          const list = D.PLACES.filter(p => (p.name + ' ' + p.subtitle + ' ' + p.description).toLowerCase().includes(q));
          rows.innerHTML = list.length ? list.map(p => `<button class="place-row" data-id="${p.id}"><span class="pico" style="background:${KCOL[p.kind]}">${ic(KIND[p.kind])}</span><span style="flex:1;min-width:0"><b>${esc(p.name)}</b><small>${esc(p.subtitle)}</small></span><span style="color:var(--label3)">${ic('chevR', 14)}</span></button>`).join('') : `<div class="empty" style="padding:30px"><b>No Results</b>for “${esc(q)}”</div>`;
        };
        draw(''); inp.addEventListener('input', () => draw(inp.value)); inp.addEventListener('focus', () => setDet('l'));
        inp.addEventListener('blur', () => { if (!inp.value) setTimeout(() => cur === 'l' && !sel && setDet('m'), 150); });
        on(rows, 'click', '.place-row', (e, b) => { inp.blur(); selectPlace(b.dataset.id); });
        setDet(cur === 's' ? 's' : 'm');
      }

      /* ----- place card ----- */
      function selectPlace(id) {
        const i = D.PLACES.findIndex(p => p.id === id); if (i < 0) return; const pl = D.PLACES[i]; sel = id;
        setSel(id);
        const photos = pPhotos(pl);
        body.innerHTML = `<div class="pc-head"><div style="flex:1;min-width:0"><h2>${esc(pl.name)}</h2><p>${esc(pl.subtitle)}</p></div>
            <div class="pc-nav"><button data-a="prev" aria-label="Previous place">${ic('chevL')}</button><button data-a="next" aria-label="Next place">${ic('chevR')}</button><button data-a="close" aria-label="Close">${ic('xmark')}</button></div></div>
          <div class="ms-scroll">
            ${photos.length ? `<div class="pc-photos">${photos.map((p, k) => IOS.tile(p, { attrs: `data-k="${k}"` })).join('')}</div>` : ''}
            <div class="pc-actions"><button class="btn" data-a="slide" ${photos.length ? '' : 'disabled style="opacity:.4"'}>${ic('play')}Slideshow</button><a class="btn gray" target="_blank" rel="noopener" href="https://maps.apple.com/?ll=${pl.coords[0]},${pl.coords[1]}&q=${encodeURIComponent(pl.name)}">Open in Maps</a></div>
            ${pl.description ? `<div class="pc-desc">${esc(pl.description)}</div>` : ''}
            <div class="pc-meta"><div class="cell"><div class="grow">Photos</div><span class="val">${photos.length}</span></div>${pl.date ? `<div class="cell"><div class="grow">When</div><span class="val">${esc(fmtDate(pl.date) || pl.date)}</span></div>` : ''}<div class="cell"><div class="grow">Coordinates</div><span class="val" style="font-size:15px">${pl.coords[0].toFixed(2)}°, ${pl.coords[1].toFixed(2)}°</span></div></div>
          </div>`;
        setDet(cur === 'l' ? 'm' : (cur === 's' ? 'm' : cur));
        if (map) map.flyTo({ center: [pl.coords[1], pl.coords[0]], zoom: pl.zoom || 6, padding: { bottom: det.m, top: TOP }, duration: 3200, curve: 1.5, essential: true });
      }
      /* delegated once (not per selection) */
      on(body, 'click', '[data-a]', (e, b) => {
        if (!sel) return;
        const i = D.PLACES.findIndex(p => p.id === sel), n = D.PLACES.length, a = b.dataset.a;
        if (a === 'prev') selectPlace(D.PLACES[(i - 1 + n) % n].id);
        if (a === 'next') selectPlace(D.PLACES[(i + 1) % n].id);
        if (a === 'close') { showList(); fitAll(); }
        if (a === 'slide') startSlideshow(win, pPhotos(D.PLACES[i]), 0);
      });
      on(body, 'click', '.ph[data-k]', (e, t) => {
        if (!sel) return; const pl = D.PLACES.find(p => p.id === sel);
        openViewer(win, pPhotos(pl), +t.dataset.k, { from: t, backLabel: pl.name });
      });

      $('#mSat', win).classList.add('on');
      $('#mSat', win).addEventListener('click', e => {
        sat = !sat; e.currentTarget.classList.toggle('on', sat); attr.textContent = map ? (sat ? ATTR_SAT : ATTR_STD) : '';
        if (map) { map.setLayoutProperty('sat', 'visibility', sat ? 'visible' : 'none'); map.setLayoutProperty('std', 'visibility', sat ? 'none' : 'visible'); }
      });
      $('#mFit', win).addEventListener('click', () => { if (sel) { showList(); } fitAll(); });
      showList();
      if (args && args.place) setTimeout(() => selectPlace(args.place), 200);
      return {
        onOpen() { map && map.resize(); },
        onClose() { map && map.remove(); }
      };
    },
    reopen(inst, args) { /* already open: nothing to do */ }
  });

  /* ===================================================================
     MUSIC  (global player so playback survives closing the app)
     =================================================================== */
  const trackById = id => D.TRACKS.find(t => t.id === id);
  const player = IOS.player = {
    track: null, queue: [], idx: -1, playing: false, pos: 0, shuffle: false, repeat: false, vol: .8, audio: null, subs: new Set(), timer: null,
    emit(type = 'track') { this.subs.forEach(f => f(type)); if (type === 'track') IOS.updateIsland(); },
    play(queue, i) { this.queue = queue.slice(); this.idx = i; this.load(); this.resume(); },
    load() {
      const t = this.queue[this.idx]; this.track = t; this.pos = 0;
      if (this.audio) { this.audio.pause(); this.audio = null; }
      if (t && t.audio) this.attach(t);
      else if (t) IOS.trackMeta(t).then(() => { if (this.track === t && t.audio && !this.audio) { this.attach(t); if (this.playing) this.audio.play().catch(() => { }); this.emit(); } });
    },
    attach(t) {
      const a = new Audio(t.audio); a.volume = this.vol; this.audio = a;
      a.addEventListener('ended', () => { if (this.audio === a) this.next(true); });
      a.addEventListener('loadedmetadata', () => { if (isFinite(a.duration)) t.duration = Math.round(a.duration); if (this.pos > .5) a.currentTime = this.pos; this.emit('tick'); });
      a.addEventListener('error', () => { if (this.audio === a) this.audio = null; });
    },
    resume() { if (!this.track) return; this.playing = true; if (this.audio) this.audio.play().catch(() => { }); clearInterval(this.timer); this.timer = setInterval(() => this.tick(), 250); this.emit(); },
    pause() { this.playing = false; if (this.audio) this.audio.pause(); clearInterval(this.timer); this.emit(); },
    toggle() { this.playing ? this.pause() : this.resume(); },
    tick() {
      if (!this.playing) return;
      if (this.audio) this.pos = this.audio.currentTime; else this.pos += .25;
      if (!this.audio && this.pos >= this.track.duration) { this.next(true); return; }
      this.emit('tick');
    },
    next(auto) {
      if (!this.queue.length) return;
      if (auto && this.repeat) { this.pos = 0; if (this.audio) { this.audio.currentTime = 0; this.audio.play().catch(() => { }); } this.emit(); return; }
      this.idx = this.shuffle ? Math.floor(Math.random() * this.queue.length) : (this.idx + 1) % this.queue.length;
      this.load(); this.resume();
    },
    prev() {
      if (this.pos > 3) { this.seek(0); return; }
      this.idx = (this.idx - 1 + this.queue.length) % this.queue.length; this.load(); this.resume();
    },
    seek(t) { this.pos = clamp(t, 0, this.track.duration); if (this.audio) this.audio.currentTime = this.pos; this.emit('tick'); },
    setVol(v) { this.vol = clamp(v, 0, 1); if (this.audio) this.audio.volume = this.vol; this.emit('tick'); }
  };

  const art = (t, size, extra = '') => {
    const tid = t.tid || t.id, cv = t.cover || ((trackById(tid) || {}).cover);
    return `<span class="art" data-tid="${esc(tid || '')}" style="--c1:${t.c1};--c2:${t.c2};width:${size}px;height:${size}px;${extra}">${ic('note')}${cv ? `<img class="cov rem" src="${esc(cv)}" alt="" onerror="this.remove()">` : ''}${t.id ? `<img class="cov loc" src="assets/covers/${t.id}.jpg" alt="" loading="lazy" onerror="IOS.imgFix(this)">` : ''}</span>`;
  };
  const plArt = (p, size, extra = '') => art({ c1: p.c1, c2: p.c2, id: p.id, tid: p.tracks[0] }, size, extra);
  /* Real album art + 30-second previews, looked up from Apple's free iTunes Search API. A file in assets/covers/ always wins. */
  const baseTitle = t => t.title.replace(/\s+-\s+(Original Mix|Live|\d{4} Remaster|Remaster.*)$/i, '');
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
  const applyCover = t => { if (!t.cover) return; $$(`.art[data-tid="${t.id}"]`).forEach(a => { if (!$('.cov.rem', a)) a.insertAdjacentHTML('beforeend', `<img class="cov rem" src="${esc(t.cover)}" alt="" onerror="this.remove()">`); }); };
  IOS.trackMeta = t => t._meta || (t._meta = new Promise(res => {
    const ctrl = new AbortController(), to = setTimeout(() => ctrl.abort(), 7000);
    fetch('https://itunes.apple.com/search?entity=song&limit=8&term=' + encodeURIComponent(baseTitle(t) + ' ' + t.artist), { signal: ctrl.signal })
      .then(r => r.json()).then(j => {
        clearTimeout(to);
        const rs = (j.results || []).filter(x => norm(x.artistName).includes(norm(t.artist).slice(0, 6)));
        const hit = rs.find(x => norm(x.trackName).includes(norm(baseTitle(t)).slice(0, 6))) || rs[0];
        if (hit) { if (!t.cover && hit.artworkUrl100) t.cover = hit.artworkUrl100.replace('100x100bb', '600x600bb'); if (!t.audio && hit.previewUrl) { t.audio = hit.previewUrl; t.previewed = true; } }
        res(t);
      }).catch(() => res(t));
  }));
  setTimeout(() => D.TRACKS.forEach(t => IOS.trackMeta(t).then(applyCover)), 400);
  const spotifyUrl = t => t.url || 'https://open.spotify.com/search/' + encodeURIComponent(t.title + ' ' + t.artist);

  IOS.register({
    id: 'music', name: 'Spotify', icon: 'spotify',
    create(win) {
      win.classList.add('win-music'); win._baseTone = 'light';
      const tracks = visible(D.TRACKS), lists = visible(D.PLAYLISTS);
      const listTracks = pl => pl.tracks.map(trackById).filter(t => t && (!t.placeholder || D.CONFIG.showPlaceholders));
      const rows = (arr, ctx) => arr.map((t, i) => `<button class="trow ${player.track && player.track.id === t.id ? 'now' : ''}" data-i="${i}" data-id="${t.id}">${art(t, 52)}<span class="tt"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></span></button>`).join('');
      const playFrom = (arr, i) => player.play(arr, i);
      const emptyHTML = `<div class="empty"><b>No Music Yet</b>Add songs in js/data.js.</div>`;

      function songsPage(title, arr) {
        return { title, pb: 160, build(pg) { pg.add(arr.length ? `<div style="padding-top:6px">${rows(arr)}</div>` : emptyHTML); pg.on('click', '.trow', (e, b) => playFrom(arr, +b.dataset.i)); } };
      }
      function playlistPage(pl) {
        const arr = listTracks(pl);
        return {
          title: pl.name, mode: 'bare', threshold: 230, pb: 160, build(pg) {
            pg.add(`<div class="pl-head">${plArt(pl, 230)}<h2>${esc(pl.name)}</h2><p>Chi-Chi</p><div class="acts"><button class="btn" data-a="play">${ic('play')}Play</button><button class="btn" data-a="shuf">${ic('shuffle')}Shuffle</button></div></div><div style="padding-top:10px">${rows(arr)}</div>`);
            pg.on('click', '.trow', (e, b) => playFrom(arr, +b.dataset.i));
            pg.on('click', '[data-a]', (e, b) => { if (!arr.length) return; if (b.dataset.a === 'play') playFrom(arr, 0); else { player.shuffle = true; playFrom(arr, Math.floor(Math.random() * arr.length)); } });
          }
        };
      }
      const listenNow = nav => ({
        title: (() => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; })(), backTitle: 'Home', pb: 160,
        right: D.CONFIG.spotify ? [{ icon: 'person', label: 'My Spotify profile', cls: 'round', on: () => window.open(D.CONFIG.spotify, '_blank', 'noopener') }] : [], build(pg) {
          if (!lists.length && !tracks.length) { pg.add(emptyHTML); return; }
          pg.add(`<div class="h-row" style="padding-top:0"><h3>Jump back in</h3></div><div class="shelf">${lists.map(p => `<button data-pl="${p.id}">${plArt(p, 158)}<b>${esc(p.name)}</b><small>${esc(p.desc)}</small></button>`).join('')}</div>
            <div class="h-row"><h3>Liked Songs</h3></div><div>${rows(tracks)}</div>`);
          pg.on('click', '[data-pl]', (e, b) => nav.push(playlistPage(lists.find(p => p.id === b.dataset.pl))));
          pg.on('click', '.trow', (e, b) => playFrom(tracks, +b.dataset.i));
        }
      });
      const library = nav => ({
        title: 'Your Library', pb: 160, build(pg) {
          const entries = [['Playlists', 'playlists', 'libNote'], ['Artists', 'artists', 'person'], ['Albums', 'albums', 'albums'], ['Liked Songs', 'songs', 'heartFill']];
          if (D.CONFIG.spotify) entries.push(['Chi-Chi on Spotify', 'profile', 'person']);
          pg.add(`<div class="group" style="background:none;margin-top:6px">${entries.map(([n, k, i]) => `<button class="cell ico" data-k="${k}" style="padding-left:20px"><span style="color:var(--tint);width:30px">${ic(i, 26)}</span><div class="grow" style="font-size:20px">${n}</div><span class="chev">${ic('chevR')}</span></button>`).join('')}</div>`);
          pg.on('click', '[data-k]', (e, b) => {
            const k = b.dataset.k;
            if (k === 'profile') { window.open(D.CONFIG.spotify, '_blank', 'noopener'); return; }
            if (k === 'songs') nav.push(songsPage('Liked Songs', tracks));
            if (k === 'playlists') nav.push({ title: 'Playlists', pb: 160, build(p2) { p2.add(`<div style="padding-top:6px">${lists.map(p => `<button class="trow" data-pl="${p.id}">${plArt(p, 52)}<span class="tt"><b>${esc(p.name)}</b><small>${esc(p.desc)}</small></span></button>`).join('')}</div>`); p2.on('click', '[data-pl]', (e2, b2) => nav.push(playlistPage(lists.find(p => p.id === b2.dataset.pl)))); } });
            if (k === 'artists' || k === 'albums') {
              const key = k === 'artists' ? 'artist' : 'album', names = [...new Set(tracks.map(t => t[key]))];
              nav.push({ title: k === 'artists' ? 'Artists' : 'Albums', pb: 160, build(p2) { p2.add(`<div style="padding-top:6px">${names.map(n => { const t = tracks.find(x => x[key] === n); return `<button class="trow" data-n="${esc(n)}">${art(t, 52, k === 'artists' ? 'border-radius:50%' : '')}<span class="tt"><b>${esc(n)}</b><small>${tracks.filter(x => x[key] === n).length} songs</small></span></button>`; }).join('')}</div>`); p2.on('click', '[data-n]', (e2, b2) => nav.push(songsPage(b2.dataset.n, tracks.filter(x => x[key] === b2.dataset.n)))); } });
            }
          });
        }
      });
      const search = nav => ({
        title: 'Search', pb: 160, build(pg) {
          pg.add(`<label class="searchfield">${ic('search')}<input type="search" placeholder="Artists, Songs, Playlists" aria-label="Search music"></label><div class="res"></div>`);
          const res = $('.res', pg.el), inp = $('input', pg.el);
          const draw = () => {
            const q = inp.value.trim().toLowerCase();
            if (!q) { res.innerHTML = `<div class="h-row" style="padding-top:4px"><h3>Browse all</h3></div><div class="album-grid">${lists.map(p => `<button data-pl="${p.id}" style="position:relative">${plArt(p, 100, 'width:100%;height:84px;border-radius:9px;align-items:flex-end;justify-items:start;padding:8px 10px')}<b style="position:absolute;left:10px;top:8px;color:#fff;font-weight:700;font-size:16px">${esc(p.name)}</b></button>`).join('')}</div>`; return; }
            const hs = tracks.filter(t => (t.title + ' ' + t.artist + ' ' + t.album).toLowerCase().includes(q)), hp = lists.filter(p => p.name.toLowerCase().includes(q));
            res._hs = hs;
            res.innerHTML = (hp.length ? `<div class="h-row"><h3>Playlists</h3></div>${hp.map(p => `<button class="trow" data-pl="${p.id}">${plArt(p, 52)}<span class="tt"><b>${esc(p.name)}</b><small>${esc(p.desc)}</small></span></button>`).join('')}` : '') + (hs.length ? `<div class="h-row"><h3>Songs</h3></div>${rows(hs)}` : '') + (!hp.length && !hs.length ? `<div class="empty"><b>No Results</b>for “${esc(inp.value)}”</div>` : '');
          };
          draw(); inp.addEventListener('input', draw);
          on(res, 'click', '[data-pl]', (e, b) => nav.push(playlistPage(lists.find(p => p.id === b.dataset.pl))));
          on(res, 'click', '.trow[data-i]', (e, b) => playFrom(res._hs, +b.dataset.i));
        }
      });

      const tabs = new Tabs(win, [
        { id: 'now', label: 'Home', icon: 'house', root: listenNow },
        { id: 'lib', label: 'Your Library', icon: 'libNote', root: library },
        { id: 'search', label: 'Search', icon: 'search', root: search }
      ]);

      /* ----- mini player ----- */
      const mini = el(`<div class="mini hidden"><span class="mart"></span><button class="mt" aria-label="Open player"></button><button class="ctl" data-a="pp" aria-label="Play or pause"></button><button class="ctl" data-a="nx" aria-label="Next">${ic('fwd')}</button></div>`);
      win.append(mini);
      mini.addEventListener('click', e => {
        const a = e.target.closest('[data-a]');
        if (a) { a.dataset.a === 'pp' ? player.toggle() : player.next(); return; }
        if (player.track) openNP();
      });

      /* ----- now playing ----- */
      let np = null;
      function openNP() {
        if (np) return;
        np = el(`<div class="np" style="--c1:${player.track.c1};--c2:${player.track.c2}"><div class="grabber" id="npGrab"></div><div class="npart"></div>
          <div class="np-meta"><div class="mm"><b></b><small></small></div></div>
          <div class="scrub"><div class="bar"><div class="fill"></div></div><div class="times"><span class="t0">0:00</span><span class="t1">-0:00</span></div></div>
          <div class="np-ctl"><button class="sm" data-a="shuf" aria-label="Shuffle">${ic('shuffle')}</button><button data-a="prev" aria-label="Previous">${ic('back')}</button><button class="big" data-a="pp" aria-label="Play or pause"></button><button data-a="next" aria-label="Next">${ic('fwd')}</button><button class="sm" data-a="rep" aria-label="Repeat">${ic('repeat')}</button></div>
          <div class="vol">${ic('speaker', 16)}<div class="bar"><div class="fill"></div></div>${ic('speakerWave', 16)}</div><span class="np-note"></span><a class="np-open" target="_blank" rel="noopener">Open in Spotify</a></div>`);
        win.append(np); void np.offsetWidth; np.classList.add('on');
        IOS.setTone(win, 'light'); renderNP();
        on(np, 'click', '[data-a]', (e, b) => { const a = b.dataset.a; if (a === 'pp') player.toggle(); if (a === 'prev') player.prev(); if (a === 'next') player.next(); if (a === 'shuf') { player.shuffle = !player.shuffle; renderNP(); } if (a === 'rep') { player.repeat = !player.repeat; renderNP(); } });
        $('#npGrab', np).addEventListener('click', closeNP);
        // drag-down to dismiss
        let st = null;
        np.addEventListener('pointerdown', e => { if (e.target.closest('.bar,.np-ctl,button')) return; st = { y: e.clientY }; np.setPointerCapture(e.pointerId); np.style.transition = 'none'; });
        np.addEventListener('pointermove', e => { if (!st) return; const dy = Math.max(0, (e.clientY - st.y) / IOS.scale); np.style.transform = `translateY(${dy}px)`; st.dy = dy; });
        const up = () => { if (!st) return; const d = st.dy || 0; st = null; np.style.transition = ''; if (d > 120) closeNP(); else np.style.transform = ''; };
        np.addEventListener('pointerup', up); np.addEventListener('pointercancel', up);
        // scrubbers
        const bind = (bar, fn) => {
          let drag = false; const set = e => { const r = bar.getBoundingClientRect(); fn(clamp((e.clientX - r.left) / r.width, 0, 1)); };
          bar.addEventListener('pointerdown', e => { drag = true; bar.setPointerCapture(e.pointerId); set(e); });
          bar.addEventListener('pointermove', e => { if (drag) set(e); });
          bar.addEventListener('pointerup', () => drag = false); bar.addEventListener('pointercancel', () => drag = false);
        };
        bind($('.scrub .bar', np), f => player.seek(f * player.track.duration));
        bind($('.vol .bar', np), f => player.setVol(f));
      }
      function closeNP() { if (!np) return; const n = np; np = null; IOS.setTone(win, null); n.classList.remove('on'); n.style.transform = ''; setTimeout(() => n.remove(), 520); }
      function renderNP() {
        if (!np || !player.track) return; const t = player.track;
        np.style.setProperty('--c1', t.c1); np.style.setProperty('--c2', t.c2);
        $('.npart', np).innerHTML = art(t, 400, 'width:100%;height:auto;aspect-ratio:1');
        np.classList.toggle('paused', !player.playing);
        $('.np-open', np).href = spotifyUrl(t); $('.np-note', np).textContent = player.audio && t.previewed ? '30-second preview' : ''; $('.np-meta b', np).textContent = t.title; $('.np-meta small', np).textContent = t.artist;
        $('[data-a=pp]', np).innerHTML = ic(player.playing ? 'pause' : 'play');
        $('[data-a=shuf]', np).classList.toggle('on', player.shuffle); $('[data-a=rep]', np).classList.toggle('on', player.repeat);
        tickNP();
      }
      function tickNP() {
        if (!np || !player.track) return; const t = player.track;
        $('.scrub .fill', np).style.width = (player.pos / t.duration * 100) + '%';
        $('.t0', np).textContent = mmss(player.pos); $('.t1', np).textContent = '-' + mmss(t.duration - player.pos);
        $('.vol .fill', np).style.width = (player.vol * 100) + '%';
      }
      function renderMini() {
        const t = player.track; mini.classList.toggle('hidden', !t); win.classList.toggle('has-mini', !!t);
        if (!t) return;
        $('.mart', mini).outerHTML = `<span class="mart">${art(t, 42)}</span>`;
        $('.mt', mini).textContent = t.title; $('[data-a=pp]', mini).innerHTML = ic(player.playing ? 'pause' : 'play');
        $$('.trow', win).forEach(r => r.classList.toggle('now', r.dataset.id === t.id));
      }
      const sub = type => { if (type === 'tick') tickNP(); else { renderMini(); renderNP(); } };
      player.subs.add(sub); renderMini();
      return { onClose() { player.subs.delete(sub); IOS.updateIsland(); } };
    }
  });
})();
