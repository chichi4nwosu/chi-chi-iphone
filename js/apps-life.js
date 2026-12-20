/* apps-life.js — Projects, Safari, Books, Files, Notes, Calendar, Messages, Contacts, Settings */
(function () {
  const IOS = window.IOS, D = IOS.D, C = D.CONFIG;
  const { $, $$, esc, el, on, clamp, EASE, dur, store, visible, timeStr, parseDate, fmtDate, ic } = IOS.h;
  const { Tabs, Nav } = IOS;
  const chev = `<span class="chev">${ic('chevR')}</span>`;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const initials = 'CN';
  const share = (win, data) => {
    if (navigator.share) navigator.share(data).catch(() => { });
    else if (navigator.clipboard) navigator.clipboard.writeText(data.url || location.href).then(() => IOS.media.toast(win, 'Link copied'), () => IOS.media.toast(win, 'Sharing isn’t available here'));
    else IOS.media.toast(win, 'Sharing isn’t available here');
  };
  const portrait = () => IOS.photos().find(p => p.id === 'portrait-01');
  const avatar = (size, fs) => { const p = D.PHOTOS.find(x => x.id === 'portrait-01'); return `<span class="avatar" style="width:${size}px;height:${size}px;font-size:${fs}px">${initials}${p ? `<img src="${esc(p.src)}" alt="" onerror="IOS.imgFix(this)">` : ''}</span>`; };
  const emptyHTML = (t, d) => `<div class="empty"><b>${t}</b>${d}</div>`;

  /* ===================================================================
     PROJECTS (App Store style)
     =================================================================== */
  IOS.register({
    id: 'projects', name: 'Projects', icon: 'projects',
    create(win, args) {
      const all = visible(D.PROJECTS);
      const icon = (p, size) => `<span class="appico" style="width:${size}px;height:${size}px;--c1:${p.icon.c1};--c2:${p.icon.c2}">${ic(p.icon.glyph)}</span>`;
      const rowsHTML = list => list.map(p => `<button class="arow" data-id="${p.id}">${icon(p, 64)}<span class="tx"><b>${esc(p.name)}</b><small>${esc(p.subtitle)}</small></span><span class="btn get">View</span></button>`).join('');

      function detail(p) {
        return {
          mode: 'bare', title: p.name, threshold: 120, hideTabs: false, pb: 100, build(pg) {
            const links = [p.poster && { t: 'View Poster', u: p.poster }, p.demo && { t: 'Open Demo', u: p.demo }, p.github && { t: 'View Code', u: p.github }].filter(Boolean);
            const facts = [{ l: 'Category', v: p.kind, s: 'Project type' }];
            if (p.tags.length) facts.push({ l: 'Built with', v: p.tags[0], s: p.tags.length > 1 ? `+${p.tags.length - 1} more` : 'Technology' });
            (p.facts || []).forEach(f => facts.push(f));
            if (p.github) facts.push({ l: 'Source', v: 'GitHub', s: 'Code available' });
            pg.add(`<div class="d-head">${icon(p, 118)}<div style="min-width:0"><h1>${esc(p.name)}</h1><p>${esc(p.subtitle)}</p>
                <div class="acts">${links[0] ? `<a class="btn" style="height:30px;padding:0 20px" target="_blank" rel="noopener" href="${esc(links[0].u)}">${{ 'View Poster': 'Poster', 'Open Demo': 'Open', 'View Code': 'Code' }[links[0].t]}</a>` : `<span class="btn get" style="color:var(--label2)">Project</span>`}
                <button class="btn gray" data-a="share" style="width:30px;height:30px;padding:0;border-radius:50%" aria-label="Share">${ic('share')}</button></div></div></div>
              <div class="facts">${facts.map(f => `<div class="fact"><small>${esc(f.l)}</small><b>${esc(f.v)}</b><span>${esc(f.s)}</span></div>`).join('')}</div>
              ${p.screenshots && p.screenshots.length ? `<div class="d-sec"><h3>Preview</h3></div><div class="shots">${p.screenshots.map(s => `<div class="ph" style="--c1:#c7d2de;--c2:#e9dccb"><img src="${esc(s)}" alt="" onerror="IOS.imgFix(this)"></div>`).join('')}</div>` : ''}
              <div class="d-sec"><h3>About</h3><p>${esc(p.description)}</p></div>
              ${p.highlights && p.highlights.length ? `<div class="d-sec"><h3>What I did</h3><ul class="hl">${p.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul></div>` : ''}
              <div class="d-sec"><h3>Technologies</h3><div class="chips">${p.tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>
              <div class="d-sec" style="padding-bottom:6px"><h3>Information</h3></div>
              <div class="group"><div class="cell"><div class="grow">Category</div><span class="val">${esc(p.kind)}</span></div>
                ${[['Role', p.role], ['Organization', p.org], ['Mentors', p.mentors], ['When', p.dates], ['Funding', p.funding]].filter(r => r[1]).map(r => `<div class="cell"><div class="grow">${r[0]}</div><span class="val" style="white-space:normal;text-align:right;max-width:62%;font-size:15px">${esc(r[1])}</span></div>`).join('')}
                ${links.map(l => `<a class="cell" target="_blank" rel="noopener" href="${esc(l.u)}"><div class="grow" style="color:var(--tint)">${l.t}</div>${chev}</a>`).join('')}</div>
              ${p.placeholder ? `<p class="sect-f" style="margin-top:-14px">This is a placeholder — replace it in js/data.js.</p>` : ''}`);
            pg.on('click', '[data-a=share]', () => share(win, { title: p.name, text: p.subtitle, url: location.href }));
          }
        };
      }
      const open = (nav, id) => nav.push(detail(all.find(p => p.id === id)));

      const today = nav => ({
        title: 'Today', pb: 100, build(pg) {
          pg.body.insertBefore(el(`<div class="s-date">${esc(new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }))}</div>`), pg.body.firstChild);
          if (!all.length) { pg.add(emptyHTML('No Projects', 'Add projects in js/data.js.')); return; }
          const sorted = [...all].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
          pg.add(sorted.map((p, k) => `<button class="today-card" data-id="${p.id}" style="--c1:${p.icon.c1};--c2:${p.icon.c2}"><div class="bg"></div><div class="big-g">${ic(p.icon.glyph)}</div>
            <div class="tc-t"><small>${k === 0 ? 'Featured Project' : esc(p.kind)}</small><h2>${esc(p.name)}</h2></div>
            <div class="tc-b">${icon(p, 48)}<span class="tx"><b>${esc(p.name)}</b><span>${esc(p.subtitle)}</span></span><span class="btn get" style="background:rgba(255,255,255,.25);color:#fff">View</span></div></button>`).join(''));
          pg.on('click', '.today-card', (e, b) => open(nav, b.dataset.id));
        }
      });
      const listTab = (title, test) => nav => ({
        title, pb: 100, build(pg) {
          const list = all.filter(test);
          if (!list.length) { pg.add(emptyHTML('Nothing Here Yet', 'Projects in this category appear here.')); return; }
          const kinds = [...new Set(list.map(p => p.kind))];
          pg.add(kinds.map(k => `<div class="h-row" style="padding-top:6px"><h3 style="font-size:20px">${esc(k)}</h3></div>${rowsHTML(list.filter(p => p.kind === k))}`).join(''));
          pg.on('click', '.arow', (e, b) => open(nav, b.dataset.id));
        }
      });
      const search = nav => ({
        title: 'Search', pb: 100, build(pg) {
          pg.add(`<label class="searchfield">${ic('search')}<input type="search" placeholder="Projects, technologies" aria-label="Search projects"></label><div class="res"></div>`);
          const res = $('.res', pg.el), inp = $('input', pg.el);
          const draw = () => { const q = inp.value.trim().toLowerCase(); const l = all.filter(p => !q || (p.name + ' ' + p.subtitle + ' ' + p.tags.join(' ') + ' ' + p.kind).toLowerCase().includes(q)); res.innerHTML = l.length ? rowsHTML(l) : emptyHTML('No Results', `for “${esc(inp.value)}”`); };
          draw(); inp.addEventListener('input', draw);
          on(res, 'click', '.arow', (e, b) => open(nav, b.dataset.id));
        }
      });
      const tabs = new Tabs(win, [
        { id: 'today', label: 'Today', icon: 'today', root: today },
        { id: 'projects', label: 'Projects', icon: 'layers', root: listTab('Projects', p => p.kind !== 'Research') },
        { id: 'research', label: 'Research', icon: 'flask', root: listTab('Research', p => p.kind === 'Research') },
        { id: 'search', label: 'Search', icon: 'search', root: search }
      ]);
      if (args && args.project && all.find(p => p.id === args.project)) setTimeout(() => open(tabs.nav, args.project), 520);
      return { tabs };
    }
  });

  /* ===================================================================
     SAFARI
     =================================================================== */
  IOS.register({
    id: 'safari', name: 'Safari', icon: 'safari',
    create(win) {
      const favs = D.FAVORITES.filter(f => f.url);
      const items = visible(D.PROJECTS).filter(p => !p.placeholder);
      win.innerHTML = `<div class="scroll" id="sfMain" style="padding-top:0;--pb:140px"></div>
        <div class="sf-bar"><div class="sf-url">${ic('lock')}<input type="text" id="sfIn" placeholder="Search or enter website name" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Address"><div class="prog"></div></div>
        <div class="sf-tools"><button id="sfBack" aria-label="Back" disabled>${ic('chevL')}</button><button id="sfFwd" aria-label="Forward" disabled>${ic('chevR')}</button><button id="sfShare" aria-label="Share">${ic('share')}</button><button id="sfHome" aria-label="Start Page">${ic('bookmark')}</button></div></div>`;
      const main = $('#sfMain', win), inp = $('#sfIn', win), prog = $('.prog', win);
      let hist = [{ v: 'start' }], pos = 0;
      const cur = () => hist[pos];
      function go(state) { hist = hist.slice(0, pos + 1); hist.push(state); pos++; render(); }
      function loadBar(cb) {
        prog.style.transition = 'none'; prog.style.width = '0'; prog.style.opacity = 1; void prog.offsetWidth;
        prog.style.transition = 'width .45s ease'; prog.style.width = '72%';
        setTimeout(() => { prog.style.width = '100%'; setTimeout(() => { prog.style.opacity = 0; cb && cb(); }, 260); }, 420);
      }
      function openExt(url) { loadBar(() => window.open(url, '_blank', 'noopener')); }
      function render() {
        const s = cur();
        if (s.v === 'start') {
          main.innerHTML = `<div class="sf-start"><h2 class="sf-h" style="padding-top:0">Favorites</h2>
            <div class="fav-grid">${favs.map(f => `<button class="fav" data-u="${esc(f.url)}"><i style="background:${f.color}">${esc(f.mark === 'gh' ? '' : f.mark)}${f.mark === 'gh' ? ic('code', 28) : ''}</i>${esc(f.name)}</button>`).join('')}</div>
            <h2 class="sf-h">Highlights</h2>
            ${items.length ? items.map(p => `<button class="sf-card" data-id="${p.id}"><small>${esc(p.kind)}${p.tags.length ? ' · ' + esc(p.tags.slice(0, 2).join(', ')) : ''}</small><b>${esc(p.name)}</b><p>${esc(p.subtitle)}</p></button>`).join('') : `<div class="empty" style="padding:30px"><b>No highlights yet</b>Add projects in js/data.js.</div>`}</div>`;
          inp.value = ''; inp.placeholder = 'Search or enter website name';
        } else {
          const p = items.find(x => x.id === s.id);
          main.innerHTML = `<div class="reader"><small>${esc(p.kind)}</small><h1>${esc(p.name)}</h1><p>${esc(p.subtitle)}.</p><p>${esc(p.description)}</p>
            <div class="chips" style="margin:0 0 20px">${p.tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">${p.github ? `<a class="btn" target="_blank" rel="noopener" href="${esc(p.github)}">View Code</a>` : ''}${p.demo ? `<a class="btn gray" target="_blank" rel="noopener" href="${esc(p.demo)}">Open Demo</a>` : ''}</div></div>`;
          inp.value = p.name;
        }
        main.scrollTop = 0;
        $('#sfBack', win).disabled = pos === 0; $('#sfFwd', win).disabled = pos >= hist.length - 1;
      }
      on(main, 'click', '.fav', (e, b) => openExt(b.dataset.u));
      on(main, 'click', '.sf-card', (e, b) => { loadBar(); go({ v: 'article', id: b.dataset.id }); });
      $('#sfBack', win).addEventListener('click', () => { if (pos > 0) { pos--; render(); } });
      $('#sfFwd', win).addEventListener('click', () => { if (pos < hist.length - 1) { pos++; render(); } });
      $('#sfHome', win).addEventListener('click', () => { if (cur().v !== 'start') go({ v: 'start' }); });
      $('#sfShare', win).addEventListener('click', () => share(win, { title: 'Chi-Chi’s iPhone', url: location.href }));
      inp.addEventListener('focus', () => setTimeout(() => inp.select(), 0));
      inp.addEventListener('blur', () => { const s = cur(); inp.value = s.v === 'start' ? '' : (items.find(x => x.id === s.id) || {}).name || ''; });
      inp.addEventListener('keydown', e => {
        if (e.key !== 'Enter') return; const v = inp.value.trim(); if (!v) return;
        const u = /^https?:\/\//i.test(v) ? v : (/^[^\s]+\.[a-z]{2,}(\/.*)?$/i.test(v) ? 'https://' + v : 'https://www.google.com/search?q=' + encodeURIComponent(v));
        inp.blur(); openExt(u);
      });
      render();
    }
  });

  /* ===================================================================
     BOOKS
     =================================================================== */
  IOS.register({
    id: 'books', name: 'Books', icon: 'books',
    create(win) {
      win.classList.add('win-books'); win.style.setProperty('--tint', '#f56a14');
      const all = visible(D.BOOKS), wanted = new Set(all.filter(b => b.status === 'want').map(b => b.id));
      const cover = (b, w, h, small) => `<span class="cover" style="--c1:${b.c1};--c2:${b.c2};width:${w}px;height:${h}px"><span class="cv"><b>${esc(b.title)}</b><small>${esc(b.author)}</small></span></span>`;
      const label = { reading: 'Currently Reading', want: 'Want to Read', finished: 'Finished', favorite: 'Favorite' };
      function detail(b) {
        return {
          mode: 'bare', title: b.title, threshold: 260, pb: 60, build(pg) {
            pg.add(`<div class="bk-detail">${cover(b, 170, 255)}<h1>${esc(b.title)}</h1><p>${esc(b.author)}</p>
              <div class="row">${b.status === 'favorite' ? '' : `<button class="btn" data-a="want">${wanted.has(b.id) ? ic('check') + 'In Want to Read' : 'Want to Read'}</button>`}<button class="btn ${b.status === 'favorite' ? '' : 'gray'}" data-a="share">${ic('share')}Share</button></div>
              <div class="bk-note"><b>${esc(label[b.status])}</b>${b.note ? '<br>' + esc(b.note) : ''}</div>
              ${b.status === 'reading' ? `<div class="prog-bar"><i style="width:${Math.round(b.progress * 100)}%"></i></div><div style="text-align:left;color:var(--label2);font-size:13px">${Math.round(b.progress * 100)}% complete</div>` : ''}
              ${b.placeholder ? `<p class="sect-f" style="padding:14px 0 0;margin:0;text-align:left">Placeholder — replace in js/data.js.</p>` : ''}</div>`);
            pg.on('click', '[data-a=want]', (e, btn) => { wanted.has(b.id) ? wanted.delete(b.id) : wanted.add(b.id); btn.innerHTML = wanted.has(b.id) ? ic('check') + 'In Want to Read' : 'Want to Read'; });
            pg.on('click', '[data-a=share]', () => share(win, { title: b.title, text: `${b.title} — ${b.author}`, url: location.href }));
          }
        };
      }
      const shelf = (list, nav) => `<div class="bk-shelf">${list.map(b => `<button data-id="${b.id}">${cover(b, 110, 165)}<b>${esc(b.title)}</b><small>${esc(b.author)}</small></button>`).join('')}</div>`;
      const openB = (nav, id) => nav.push(detail(all.find(b => b.id === id)));
      const now = nav => ({
        title: 'Reading Now', pb: 100, build(pg) {
          if (!all.length) { pg.add(emptyHTML('No Books', 'Add books in js/data.js.')); return; }
          const rd = all.filter(b => b.status === 'reading'), wn = all.filter(b => b.status === 'want'), fn = all.filter(b => b.status === 'finished'), fv = all.filter(b => b.status === 'favorite');
          if (rd.length) pg.add(`<div class="h-row" style="padding-top:2px"><h3>Continue</h3></div>` + rd.map(b => `<button class="bk-hero" data-id="${b.id}" style="margin-bottom:12px">${cover(b, 100, 150)}<span class="bi"><small>Currently Reading</small><b>${esc(b.title)}</b><small>${esc(b.author)}</small><span class="prog-bar"><i style="width:${Math.round(b.progress * 100)}%"></i></span><small>${Math.round(b.progress * 100)}% complete</small></span></button>`).join(''));
          if (fv.length) pg.add(`<div class="h-row" style="padding-top:2px"><h3>Favorites</h3></div>${shelf(fv)}`);
          if (wn.length) pg.add(`<div class="h-row"><h3>Want to Read</h3></div>${shelf(wn)}`);
          if (fn.length) pg.add(`<div class="h-row"><h3>Finished</h3></div>${shelf(fn)}`);
          pg.on('click', '[data-id]', (e, b) => openB(nav, b.dataset.id));
        }
      });
      const library = nav => ({
        title: 'Library', pb: 100, build(pg) {
          pg.add(`<div style="padding:0 16px 12px"><div class="seg">${['All', ...[...new Set(all.map(b => b.status))].map(k => ({ reading: 'Reading', want: 'Want', finished: 'Finished', favorite: 'Favorites' }[k]))].map((t, i) => `<button data-f="${({ Favorites: 'favorite' }[t] || t.toLowerCase())}" class="${i === 0 ? 'on' : ''}">${t}</button>`).join('')}</div></div><div class="lst"></div>`);
          const lst = $('.lst', pg.el); let f = 'all';
          const draw = () => {
            const l = all.filter(b => f === 'all' || b.status === f);
            lst.innerHTML = l.length ? `<div class="group">${l.map(b => `<button class="cell" data-id="${b.id}" style="padding:10px 16px">${cover(b, 44, 66)}<div class="grow"><div style="font-weight:600">${esc(b.title)}</div><span class="sub">${esc(b.author)} · ${esc(label[b.status])}</span></div>${chev}</button>`).join('')}</div>` : emptyHTML('Nothing Here', 'No books in this list yet.');
          };
          draw();
          pg.on('click', '.seg button', (e, b) => { f = b.dataset.f; $$('.seg button', pg.el).forEach(x => x.classList.toggle('on', x === b)); draw(); });
          pg.on('click', '.cell[data-id]', (e, b) => openB(nav, b.dataset.id));
        }
      });
      const search = nav => ({
        title: 'Search', pb: 100, build(pg) {
          pg.add(`<label class="searchfield">${ic('search')}<input type="search" placeholder="Title or author" aria-label="Search books"></label><div class="res"></div>`);
          const res = $('.res', pg.el), inp = $('input', pg.el);
          const draw = () => { const q = inp.value.trim().toLowerCase(); const l = all.filter(b => !q || (b.title + ' ' + b.author).toLowerCase().includes(q)); res.innerHTML = l.length ? `<div class="group">${l.map(b => `<button class="cell" data-id="${b.id}" style="padding:10px 16px">${cover(b, 44, 66)}<div class="grow"><div style="font-weight:600">${esc(b.title)}</div><span class="sub">${esc(b.author)}</span></div>${chev}</button>`).join('')}</div>` : emptyHTML('No Results', `for “${esc(inp.value)}”`); };
          draw(); inp.addEventListener('input', draw); on(res, 'click', '.cell', (e, b) => openB(nav, b.dataset.id));
        }
      });
      new Tabs(win, [
        { id: 'now', label: 'Reading Now', icon: 'book', root: now },
        { id: 'lib', label: 'Library', icon: 'books', root: library },
        { id: 'search', label: 'Search', icon: 'search', root: search }
      ]);
    }
  });

  /* ===================================================================
     FILES
     =================================================================== */
  IOS.register({
    id: 'files', name: 'Files', icon: 'files',
    create(win) {
      const folders = D.FOLDERS.map(f => ({ ...f, files: visible(f.files) }));
      const fileIc = `<span class="file-ic">${ic('doc')}</span>`;
      const fileRows = (list, showFolder) => list.map((f, i) => `<button class="cell ico" data-f="${i}">${fileIc}<div class="grow"><div>${esc(f.name)}</div><span class="sub">${esc(showFolder ? f._folder + ' · ' : '')}${esc(f.kind || 'Document')}</span></div>${chev}</button>`).join('');

      function quick(f) {
        return {
          mode: 'inline', title: f.name, build(pg) {
            pg.add(`<div class="quick"><div class="doc-big">${ic('doc')}</div><h2>${esc(f.name)}</h2><p>${esc(f.kind || 'Document')}</p>
              ${f.desc ? `<p>${esc(f.desc)}</p>` : ''}
              ${f.url ? `<a class="btn wide" target="_blank" rel="noopener" href="${esc(f.url)}">Open</a>` : (f.placeholder ? `<p>This file hasn’t been added yet. Put it in <b>assets/files</b> and set its <b>url</b> in js/data.js.</p>` : '')}</div>`);
          }
        };
      }
      function folderPage(f) {
        return {
          title: f.name, pb: 100, build(pg) {
            pg.add(f.files.length ? `<div class="group">${fileRows(f.files)}</div>` : emptyHTML('Folder Is Empty', 'Add files in js/data.js.'));
            pg.on('click', '.cell[data-f]', (e, b) => pg.nav.push(quick(f.files[+b.dataset.f])));
          }
        };
      }
      const iphone = nav => ({
        title: 'On My iPhone', pb: 100, build(pg) {
          pg.add(`<div class="group">${folders.map((f, i) => `<button class="cell ico" data-k="${i}"><span class="folder-ic">${ic('folder')}</span><div class="grow"><div>${esc(f.name)}</div><span class="sub">${f.files.length ? f.files.length + ' item' + (f.files.length === 1 ? '' : 's') : 'Empty'}</span></div>${chev}</button>`).join('')}</div>`);
          pg.on('click', '.cell[data-k]', (e, b) => nav.push(folderPage(folders[+b.dataset.k])));
        }
      });
      const browse = nav => ({
        title: 'Browse', grouped: true, pb: 100, build(pg) {
          pg.add(`<div class="sect-h" style="padding-top:6px">Locations</div><div class="group"><button class="cell ico" data-a="loc"><span class="folder-ic">${ic('folder')}</span><div class="grow">On My iPhone</div>${chev}</button></div>
            <div class="sect-h">Folders</div><div class="group">${folders.map((f, i) => `<button class="cell ico" data-k="${i}"><span class="folder-ic">${ic('folder')}</span><div class="grow">${esc(f.name)}</div><span class="val">${f.files.length}</span>${chev}</button>`).join('')}</div>`);
          pg.on('click', '[data-a=loc]', () => nav.push(iphone(nav)));
          pg.on('click', '[data-k]', (e, b) => nav.push(folderPage(folders[+b.dataset.k])));
        }
      });
      const recents = nav => ({
        title: 'Recents', pb: 100, build(pg) {
          const flat = folders.flatMap(f => f.files.map(x => ({ ...x, _folder: f.name })));
          pg.add(flat.length ? `<div class="group">${fileRows(flat, true)}</div>` : emptyHTML('No Recent Files', 'Files you add show up here.'));
          pg.on('click', '.cell[data-f]', (e, b) => nav.push(quick(flat[+b.dataset.f])));
        }
      });
      new Tabs(win, [
        { id: 'recents', label: 'Recents', icon: 'doc', root: nav => { const r = recents(nav); r.grouped = true; return r; } },
        { id: 'browse', label: 'Browse', icon: 'folder', root: browse }
      ], { start: 'browse' });
    }
  });

  /* ===================================================================
     NOTES
     =================================================================== */
  IOS.register({
    id: 'notes', name: 'Notes', icon: 'notes',
    create(win) {
      win.classList.add('win-notes');
      const nav = new Nav(win);
      const notes = visible(D.NOTES);
      const noteHTML = n => `<button class="cell note-row" data-id="${n.id}"><div class="grow"><div style="font-weight:600">${esc(n.title)}</div><span class="sub">${n.date ? esc(fmtDate(n.date, { month: 'short', day: 'numeric', year: 'numeric' })) + '&nbsp;&nbsp;' : ''}${esc(n.body[0].slice(0, 60))}</span></div>${chev}</button>`;
      function notePage(n) {
        return {
          mode: 'inline', title: '', backLabel: n.folder, build(pg) {
            pg.el.querySelector('.nb-r').append(el(`<button class="nb-btn" aria-label="Share">${ic('share')}</button>`));
            pg.add(`<div class="note-body"><time>${n.date ? esc(fmtDate(n.date)) : ''}</time><h1>${esc(n.title)}</h1>${n.body.map(p => `<p>${esc(p)}</p>`).join('')}${n.placeholder ? `<p style="color:var(--label2);font-size:14px">Placeholder — replace in js/data.js.</p>` : ''}</div>`);
            $('.nb-r button', pg.el).addEventListener('click', () => share(win, { title: n.title, text: n.body.join('\n'), url: location.href }));
          }
        };
      }
      function listPage(title, list) {
        return {
          title, grouped: true, pb: 60, build(pg) {
            const pinned = list.filter(n => n.pinned), rest = list.filter(n => !n.pinned);
            pg.add((pinned.length ? `<div class="sect-h" style="padding-top:6px">Pinned</div><div class="group">${pinned.map(noteHTML).join('')}</div>` : '') +
              (rest.length ? `<div class="sect-h" ${pinned.length ? '' : 'style="padding-top:6px"'}>${pinned.length ? 'Notes' : ''}</div><div class="group">${rest.map(noteHTML).join('')}</div>` : '') +
              (!list.length ? emptyHTML('No Notes', 'Add notes in js/data.js.') : `<div style="text-align:center;color:var(--label2);font-size:13px;padding-bottom:20px">${list.length} Note${list.length === 1 ? '' : 's'}</div>`));
            pg.on('click', '.note-row', (e, b) => nav.push(notePage(notes.find(n => n.id === b.dataset.id))));
          }
        };
      }
      nav.push({
        title: 'Folders', grouped: true, build(pg) {
          const folders = D.NOTE_FOLDERS;
          pg.add(`<div class="sect-h" style="padding-top:6px">On My iPhone</div><div class="group"><button class="cell ico" data-k="__all"><span style="color:var(--tint)">${ic('folder', 24)}</span><div class="grow">All Notes</div><span class="val">${notes.length}</span>${chev}</button>
            ${folders.map(f => `<button class="cell ico" data-k="${esc(f)}"><span style="color:var(--tint)">${ic('folder', 24)}</span><div class="grow">${esc(f)}</div><span class="val">${notes.filter(n => n.folder === f).length}</span>${chev}</button>`).join('')}</div>`);
          pg.on('click', '[data-k]', (e, b) => { const k = b.dataset.k; nav.push(listPage(k === '__all' ? 'All Notes' : k, k === '__all' ? notes : notes.filter(n => n.folder === k))); });
        }
      }, false);
    }
  });

  /* ===================================================================
     CALENDAR
     =================================================================== */
  IOS.register({
    id: 'calendar', name: 'Calendar', icon: 'calendar',
    create(win) {
      win.classList.add('win-cal');
      const nav = new Nav(win);
      const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      let ym = { y: now.getFullYear(), m: now.getMonth() }, sel = new Date(t0), hidden = new Set();
      const key = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const col = id => (D.CALENDARS.find(c => c.id === id) || {}).color || '#ff3b30';
      const evs = () => visible(D.EVENTS).filter(e => !hidden.has(e.calendar));
      const MONTHS = Array.from({ length: 12 }, (_, i) => new Date(2000, i, 1).toLocaleDateString('en-US', { month: 'long' }));

      function monthPage() {
        return {
          mode: 'bare', title: '', pb: 0,
          left: [{ icon: 'chevL', text: String(ym.y), cls: 'back', on: () => nav.push(yearPage()) }],
          build(pg) {
            pg.add('<div class="cal-wrap"></div>');
            const wrap = $('.cal-wrap', pg.el);
            pg.el.append(el(`<div class="cal-bar"><button data-a="today">Today</button><button data-a="cals">${ic('calendar')}Calendars</button><span style="width:60px"></span></div>`));
            function draw() {
              pg.el.querySelector('.nb-l span').textContent = ym.y;
              const first = new Date(ym.y, ym.m, 1), start = first.getDay(), dim = new Date(ym.y, ym.m + 1, 0).getDate(), rows = Math.ceil((start + dim) / 7);
              const byDay = {}; evs().forEach(e => (byDay[e.date] = byDay[e.date] || []).push(e));
              let cells = '';
              for (let i = 0; i < rows * 7; i++) {
                const d = new Date(ym.y, ym.m, 1 - start + i), k = key(d), e = byDay[k] || [];
                const cls = [d.getMonth() !== ym.m ? 'mute' : '', key(d) === key(t0) ? 'today' : '', key(d) === key(sel) ? 'sel' : ''].join(' ');
                cells += `<button class="cd ${cls}" data-d="${k}"><span>${d.getDate()}</span><div class="dots">${[...new Set(e.map(x => x.calendar))].slice(0, 3).map(c => `<i style="background:${col(c)}"></i>`).join('')}</div></button>`;
              }
              const selEvs = (byDay[key(sel)] || []);
              wrap.innerHTML = `<div class="cal-month"><span style="flex:1">${MONTHS[ym.m]}</span><button class="nb-btn" data-a="prev" aria-label="Previous month" style="padding:4px 8px">${ic('chevL')}</button><button class="nb-btn" data-a="next" aria-label="Next month" style="padding:4px 8px">${ic('chevR')}</button></div>
                <div class="cal-dow">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(x => `<span>${x}</span>`).join('')}</div><div class="cal-days">${cells}</div>
                <div class="cal-list"><h4>${esc(sel.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }))}</h4>${selEvs.length ? selEvs.map(e => `<div class="ev"><span class="bar" style="background:${col(e.calendar)}"></span><span class="tm">${esc(e.time || 'all-day')}</span><span class="et"><b>${esc(e.title)}</b><small>${esc((D.CALENDARS.find(c => c.id === e.calendar) || {}).name || '')}${e.notes ? ' · ' + esc(e.notes) : ''}</small></span></div>`).join('') : `<div style="color:var(--label2);padding:6px 0 20px">No Events</div>`}</div>`;
            }
            const shift = n => { ym.m += n; if (ym.m < 0) { ym.m = 11; ym.y--; } if (ym.m > 11) { ym.m = 0; ym.y++; } draw(); };
            draw(); pg.draw = draw;
            on(wrap, 'click', '[data-d]', (e, b) => { const [y, m, d] = b.dataset.d.split('-').map(Number); sel = new Date(y, m - 1, d); if (m - 1 !== ym.m) { ym = { y, m: m - 1 }; } draw(); });
            on(wrap, 'click', '[data-a=prev]', () => shift(-1)); on(wrap, 'click', '[data-a=next]', () => shift(1));
            let sx = null; wrap.addEventListener('pointerdown', e => { if (e.target.closest('.cal-days')) sx = { x: e.clientX, y: e.clientY }; });
            wrap.addEventListener('pointerup', e => { if (!sx) return; const dx = (e.clientX - sx.x) / IOS.scale, dy = (e.clientY - sx.y) / IOS.scale; sx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) shift(dx < 0 ? 1 : -1); });
            on(pg.el, 'click', '.cal-bar [data-a]', (e, b) => {
              if (b.dataset.a === 'today') { ym = { y: t0.getFullYear(), m: t0.getMonth() }; sel = new Date(t0); draw(); }
              if (b.dataset.a === 'cals') nav.push(calsPage());
            });
          }
        };
      }
      function yearPage() {
        return {
          mode: 'inline', title: String(ym.y), backLabel: 'Back', build(pg) {
            pg.add(`<div style="height:6px"></div><div class="year-grid">${MONTHS.map((n, m) => {
              const first = new Date(ym.y, m, 1).getDay(), dim = new Date(ym.y, m + 1, 0).getDate();
              const cur = ym.y === t0.getFullYear() && m === t0.getMonth();
              return `<button class="ym ${cur ? 'cur' : ''}" data-m="${m}"><b>${n}</b><div class="mg">${'<i></i>'.repeat(first)}${Array.from({ length: dim }, (_, d) => `<i class="${cur && d + 1 === t0.getDate() ? 't' : ''}">${d + 1}</i>`).join('')}</div></button>`;
            }).join('')}</div>`);
            pg.on('click', '[data-m]', (e, b) => { ym.m = +b.dataset.m; sel = new Date(ym.y, ym.m, 1); nav.pop(); setTimeout(() => nav.stack[0].draw && nav.stack[0].draw(), 0); });
          }
        };
      }
      function calsPage() {
        return {
          mode: 'inline', title: 'Calendars', grouped: true, left: [], noBack: true,
          right: [{ text: 'Done', cls: 'b', on: () => { nav.pop(); setTimeout(() => nav.stack[0].draw(), 0); } }],
          build(pg) {
            pg.add(`<div class="sect-h" style="padding-top:6px">On My iPhone</div><div class="group">${D.CALENDARS.map(c => `<button class="cell" data-id="${c.id}"><span style="width:22px;height:22px;border-radius:50%;background:${hidden.has(c.id) ? 'transparent' : c.color};box-shadow:inset 0 0 0 2px ${c.color};display:grid;place-items:center;color:#fff">${hidden.has(c.id) ? '' : ic('check', 12)}</span><div class="grow">${esc(c.name)}</div></button>`).join('')}</div>`);
            pg.on('click', '[data-id]', (e, b) => { const id = b.dataset.id; hidden.has(id) ? hidden.delete(id) : hidden.add(id); const c = D.CALENDARS.find(x => x.id === id), dot = b.firstElementChild; dot.style.background = hidden.has(id) ? 'transparent' : c.color; dot.innerHTML = hidden.has(id) ? '' : ic('check', 12); });
          }
        };
      }
      nav.push(monthPage(), false);
    }
  });

  /* ===================================================================
     MESSAGES
     =================================================================== */
  IOS.register({
    id: 'messages', name: 'Messages', icon: 'messages',
    create(win) {
      const nav = new Nav(win);
      let alive = true;
      const links = [
        C.github && { name: 'GitHub', url: C.github, color: '#24292f', glyph: 'code' },
        C.linkedin && { name: 'LinkedIn', url: C.linkedin, color: '#0a66c2', glyph: 'person' },
        C.instagram && { name: 'Instagram', url: C.instagram, color: 'linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)', glyph: 'cam', text: 'instagram.com/chi_chi.nwosu' },
        C.spotify && { name: 'Spotify', url: C.spotify, color: '#1ed760', glyph: 'note', text: 'open.spotify.com' },
        C.email && { name: 'Email', url: 'mailto:' + C.email, color: '#007aff', glyph: 'mail', text: C.email }
      ].filter(Boolean);
      const script = [
        { t: 'in', text: 'Hi! I’m Chi-Chi — Chinualumogu Nwosu. Ndewo! 👋' },
        { t: 'in', text: `I’m an ${C.program} student at ${C.school}.` },
        { t: 'in', text: 'I’m interested in engineering, technology, software, research, and innovation.' },
        { t: 'in', text: 'I’m from Texas, and I’ve had the chance to travel to Brazil.' },
        { t: 'in', text: 'The rest of this phone tells the story. Try Photos, Maps, and Projects.' },
        ...(links.length ? [{ t: 'in', text: 'And if you’d like to get in touch, here’s where to find me:' }, ...links.map(l => ({ t: 'link', ...l }))] : [])
      ];
      const bubble = it => {
        if (it.t === 'link') { const host = it.text || (() => { try { const u = new URL(it.url); return u.host + u.pathname.replace(/\/$/, ''); } catch (e) { return it.url; } })(); return el(`<a class="bub in link" href="${esc(it.url)}" ${it.url.startsWith('mailto') ? '' : 'target="_blank" rel="noopener"'}><div class="lp-top" style="background:${it.color}">${ic(it.glyph)}</div><div class="lp-b"><b>${esc(it.name)}</b><small>${esc(host)}</small></div></a>`); }
        return el(`<div class="bub in">${esc(it.text)}</div>`);
      };
      function convo() {
        return {
          mode: 'inline', title: 'Chi-Chi', cls: 'conv', backLabel: 'Messages', build(pg) {
            const bar = pg.el.querySelector('.navbar');
            bar.append(el(`<div class="who">${avatar(44, 16)}<span>Chi-Chi ${ic('chevR', 9)}</span></div>`));
            pg.add(`<div class="sys">iMessage<br>Today ${esc(new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }))}</div>`);
            const th = pg.body, end = () => th.scrollTo({ top: th.scrollHeight, behavior: 'smooth' });
            const comp = el(`<div class="composer"><button class="plus" aria-label="Add">${ic('plus')}</button><div class="field"><input type="text" placeholder="iMessage" aria-label="Message"><button class="send" aria-label="Send">${ic('send')}</button></div></div>`);
            pg.el.append(comp);
            const inp = $('input', comp), send = $('.send', comp);
            inp.addEventListener('input', () => send.classList.toggle('on', !!inp.value.trim()));
            const doSend = async () => {
              const v = inp.value.trim(); if (!v) return; inp.value = ''; send.classList.remove('on');
              th.append(el(`<div class="bub out last">${esc(v)}</div>`)); end();
              await sleep(600); if (!alive) return;
              if (C.email) { th.append(el(`<div class="sys">Opening your email app…</div>`)); end(); window.location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent('Hello from your website') + '&body=' + encodeURIComponent(v); }
              else { th.append(el(`<div class="sys">This is a website, so messages can’t be delivered from here.<br>Use the links above to reach Chi-Chi.</div>`)); end(); }
            };
            send.addEventListener('click', doSend); inp.addEventListener('keydown', e => { if (e.key === 'Enter') doSend(); });
            const token = { dead: false }; pg.o.onPop = () => { token.dead = true; };
            (async () => {
              await sleep(450);
              for (const it of script) {
                if (token.dead || !alive) return;
                const ty = el('<div class="typing"><i></i><i></i><i></i></div>'); th.append(ty); end();
                await sleep(it.t === 'link' ? 450 : 650 + it.text.length * 9);
                ty.remove(); if (token.dead || !alive) return;
                th.append(bubble(it)); end(); await sleep(260);
              }
            })();
          }
        };
      }
      nav.push({
        title: 'Messages', build(pg) {
          pg.add(`<label class="searchfield">${ic('search')}<input type="search" placeholder="Search" aria-label="Search messages"></label>
            <button class="conv-row" data-a="open">${avatar(50, 19)}<span class="cr"><span class="l1"><b>Chi-Chi Nwosu</b><time>now</time></span><p>Hi! I’m Chi-Chi — Chinualumogu Nwosu. Ndewo! 👋</p></span></button>`);
          pg.on('click', '[data-a=open]', () => nav.push(convo()));
        }
      }, false);
      return { onClose() { alive = false; } };
    }
  });

  /* ===================================================================
     CONTACTS
     =================================================================== */
  IOS.register({
    id: 'contacts', name: 'Contacts', icon: 'contacts',
    create(win) {
      const nav = new Nav(win);
      const ext = (u) => `target="_blank" rel="noopener" href="${esc(u)}"`;
      function card() {
        return {
          mode: 'bare', title: 'Chi-Chi Nwosu', threshold: 140, grouped: true, backLabel: 'Contacts', pb: 60, build(pg) {
            const acts = [
              { l: 'message', i: 'bubble', a: 'msg' },
              C.email && { l: 'mail', i: 'mail', h: 'mailto:' + C.email },
              C.linkedin && { l: 'linkedin', i: 'person', h: C.linkedin },
              C.instagram && { l: 'instagram', i: 'cam', h: C.instagram },
              C.github && { l: 'github', i: 'code', h: C.github }
            ].filter(Boolean);
            pg.add(`<div class="card-head">${avatar(110, 42)}<h1>${esc(C.ownerName)}</h1><p>${esc(C.program)}<br>${esc(C.school)}</p></div>
              <div class="act-row">${acts.map(a => a.h ? `<a class="act" ${a.h.startsWith('mailto') ? `href="${esc(a.h)}"` : ext(a.h)}>${ic(a.i)}${a.l}</a>` : `<button class="act" data-a="${a.a}">${ic(a.i)}${a.l}</button>`).join('')}</div>
              <div class="group">
                <div class="cell field-cell"><div class="grow"><small>school</small>${esc(C.school)}</div></div>
                <div class="cell field-cell"><div class="grow"><small>studying</small>${esc(C.program)}</div></div>
                <div class="cell field-cell"><div class="grow"><small>from</small>${esc(C.hometown)}</div></div></div>
              ${(C.email || C.linkedin || C.github || C.spotify || C.instagram) ? `<div class="group">
                ${C.email ? `<a class="cell field-cell" href="mailto:${esc(C.email)}"><div class="grow"><small>email</small><span style="color:var(--tint)">${esc(C.email)}</span></div></a>` : ''}
                ${C.linkedin ? `<a class="cell field-cell" ${ext(C.linkedin)}><div class="grow"><small>linkedin</small><span style="color:var(--tint)">${esc(C.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}</span></div></a>` : ''}
                ${C.instagram ? `<a class="cell field-cell" ${ext(C.instagram)}><div class="grow"><small>instagram</small><span style="color:var(--tint)">@chi_chi.nwosu</span></div></a>` : ''}
                ${C.spotify ? `<a class="cell field-cell" ${ext(C.spotify)}><div class="grow"><small>spotify</small><span style="color:var(--tint)">open.spotify.com/user/…</span></div></a>` : ''}
                ${C.github ? `<a class="cell field-cell" ${ext(C.github)}><div class="grow"><small>github</small><span style="color:var(--tint)">${esc(C.github.replace(/^https?:\/\/(www\.)?/, ''))}</span></div></a>` : ''}</div>` : ''}`);
            pg.on('click', '[data-a=msg]', () => IOS.open('messages'));
          }
        };
      }
      nav.push({
        title: 'Contacts', build(pg) {
          pg.add(`<label class="searchfield">${ic('search')}<input type="search" placeholder="Search" aria-label="Search contacts"></label>
            <div class="group" style="background:none;margin-bottom:6px"><button class="cell" data-a="card" style="padding:10px 16px"><span class="contact-row">${avatar(60, 22)}<span><b style="font-size:22px;font-weight:600;letter-spacing:-.02em">${esc(C.nickname)} ${esc(C.ownerName.split(' ').pop())}</b><span class="sub">My Card</span></span></span></button></div>
            <div class="sect-f" style="margin-top:6px;padding-bottom:6px">1 Contact</div>`);
          pg.on('click', '[data-a=card]', () => nav.push(card()));
          const inp = $('input', pg.el); inp.addEventListener('focus', () => { /* single contact */ });
        }
      }, false);
    }
  });

  /* ===================================================================
     SETTINGS
     =================================================================== */
  IOS.register({
    id: 'settings', name: 'Settings', icon: 'settings',
    create(win) {
      const nav = new Nav(win), S = IOS.settings;
      const save = () => { IOS.saveSettings(); IOS.applySettings(); };
      const ico = (g, c) => `<span class="cico" style="background:${c}">${ic(g)}</span>`;
      const tog = (id, on) => `<button class="toggle" data-t="${id}" role="switch" aria-checked="${on}"></button>`;
      let prev = { wifi: true, bt: true };

      function about() {
        return {
          title: 'About', grouped: true, pb: 60, build(pg) {
            const row = (l, v) => `<div class="cell"><div class="about-l" style="width:100%"><span>${l}</span><span class="v">${esc(v)}</span></div></div>`;
            pg.add(`<div class="sect-h" style="padding-top:6px"></div><div class="group">${row('Name', D.CONFIG.deviceName)}${row('Owner', C.ownerName)}${row('Studying', C.program)}${row('School', C.school)}${row('From', C.hometown)}</div>
              <div class="group">${row('Photos', IOS.photos().length)}${row('Places', D.PLACES.length)}${row('Projects', visible(D.PROJECTS).length)}${row('Version', 'Personal Website 1.0')}</div>
              <div class="group"><button class="cell" data-a="reset" style="color:var(--red)"><div class="grow">Reset Appearance &amp; Wallpaper</div></button></div>`);
            pg.on('click', '[data-a=reset]', () => { Object.assign(S, { theme: 'light', wp: 'aurora' }); save(); IOS.media.toast(win, 'Settings reset'); });
          }
        };
      }
      function display() {
        return {
          title: 'Display & Brightness', grouped: true, pb: 60, build(pg) {
            const draw = () => { $('.appear', pg.el).innerHTML = `<button class="lt ${S.theme === 'light' ? 'on' : ''}" data-v="light"><i></i>Light<span class="chk">${ic('check')}</span></button><button class="dk ${S.theme === 'dark' ? 'on' : ''}" data-v="dark"><i></i>Dark<span class="chk">${ic('check')}</span></button>`; };
            pg.add(`<div class="sect-h" style="padding-top:6px">Appearance</div><div class="group"><div class="appear"></div><div style="height:16px"></div></div><div class="sect-f">Dark mode gives every app a darker look. Your choice is remembered in this browser.</div>`);
            draw(); pg.on('click', '[data-v]', (e, b) => { S.theme = b.dataset.v; save(); draw(); });
          }
        };
      }
      function wallpaper() {
        return {
          title: 'Wallpaper', grouped: true, pb: 60, build(pg) {
            const draw = () => { $('.wp-grid', pg.el).innerHTML = D.WALLPAPERS.map(w => `<button class="wp-opt ${S.wp === w.id ? 'on' : ''}" data-w="${w.id}" data-wp="${w.id}"><i></i>${esc(w.name)}</button>`).join(''); };
            pg.add(`<div class="wp-grid"></div>`); draw();
            pg.on('click', '[data-w]', (e, b) => { S.wp = b.dataset.w; save(); draw(); });
          }
        };
      }
      function privacy() {
        return {
          title: 'Privacy & Security', grouped: true, pb: 60, build(pg) {
            pg.add(`<div class="sect-h" style="padding-top:6px">This website</div><div class="group"><div class="cell" style="display:block;line-height:1.45;font-size:15px;padding:12px 16px">It doesn’t collect personal information or use trackers. Your appearance, wallpaper, and favorite photos are saved only in this browser.<br><br>Opening Maps loads map tiles from CARTO / OpenStreetMap (or Esri for satellite), and the page may load a font from Google Fonts.</div></div>`);
          }
        };
      }
      nav.push({
        title: 'Settings', grouped: true, pb: 60, build(pg) {
          pg.add(`<div class="group" style="margin-top:4px"><button class="cell set-profile" data-a="about" style="padding:12px 16px">${avatar(60, 22)}<span class="grow"><b>${esc(C.nickname)} ${esc(C.ownerName.split(' ').pop())}</b><small>${esc(C.program)}<br>${esc(C.school)}</small></span>${chev}</button></div>
            <div class="group">
              <div class="cell ico">${ico('airplaneSm', '#ff9500')}<div class="grow">Airplane Mode</div>${tog('airplane', S.airplane)}</div>
              <div class="cell ico">${ico('wifi', '#007aff')}<div class="grow">Wi‑Fi</div>${tog('wifi', S.wifi)}</div>
              <div class="cell ico">${ico('bluetooth', '#007aff')}<div class="grow">Bluetooth</div>${tog('bt', S.bt)}</div></div>
            <div class="group">
              <button class="cell ico" data-a="about">${ico('gear', '#8e8e93')}<div class="grow">General</div>${chev}</button>
              <button class="cell ico" data-a="display">${ico('sun', '#007aff')}<div class="grow">Display &amp; Brightness</div>${chev}</button>
              <button class="cell ico" data-a="wallpaper">${ico('flower', '#32ade6')}<div class="grow">Wallpaper</div>${chev}</button></div>
            <div class="group"><button class="cell ico" data-a="privacy">${ico('shield', '#007aff')}<div class="grow">Privacy &amp; Security</div>${chev}</button></div>`);
          const sync = () => $$('.toggle', pg.el).forEach(t => t.setAttribute('aria-checked', String(!!S[t.dataset.t])));
          pg.on('click', '.toggle', (e, t) => {
            const k = t.dataset.t;
            if (k === 'airplane') { if (!S.airplane) { prev = { wifi: S.wifi, bt: S.bt }; S.airplane = true; S.wifi = false; S.bt = false; } else { S.airplane = false; S.wifi = prev.wifi; S.bt = prev.bt; } }
            else { if (S.airplane && !S[k]) { S.airplane = false; } S[k] = !S[k]; }
            save(); sync();
          });
          pg.on('click', '[data-a]', (e, b) => { const a = b.dataset.a; nav.push({ about, display, wallpaper, privacy }[a]()); });
        }
      }, false);
    }
  });
})();
