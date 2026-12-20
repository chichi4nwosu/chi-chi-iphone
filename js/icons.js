/* icons.js — SF-Symbols-style glyphs + iOS-style app icons, all inline SVG. */
(function () {
  const S = (d, o = {}) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${o.w || 2.2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const F = d => `<path d="${d}" fill="currentColor"/>`;

  const G = {
    chevL: S('M15 5 8 12l7 7', { w: 2.7 }),
    chevR: S('M9 5l7 7-7 7', { w: 2.7 }),
    chevU: S('M5 15l7-7 7 7', { w: 2.6 }),
    chevD: S('M5 9l7 7 7-7', { w: 2.6 }),
    search: '<circle cx="10.5" cy="10.5" r="6.3" fill="none" stroke="currentColor" stroke-width="2.3"/>' + S('M15.3 15.3 20.5 20.5', { w: 2.3 }),
    plus: S('M12 5v14M5 12h14', { w: 2.4 }),
    xmark: S('M6.5 6.5l11 11M17.5 6.5l-11 11', { w: 2.5 }),
    dots: '<circle cx="5.5" cy="12" r="1.9" fill="currentColor"/><circle cx="12" cy="12" r="1.9" fill="currentColor"/><circle cx="18.5" cy="12" r="1.9" fill="currentColor"/>',
    share: S('M12 14.5V3.5M8 7l4-3.800L16 7M7.200 10.500H6.500A2 2 0 0 0 4.500 12.500v6a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-.7', { w: 1.9 }),
    heart: S('M12 20.200S4.300 15.600 4.300 9.900A4.200 4.200 0 0 1 12 7.600a4.200 4.200 0 0 1 7.700 2.300c0 5.700-7.700 10.300-7.700 10.300z', { w: 1.9 }),
    heartFill: F('M12 20.500S3.800 15.800 3.800 9.800A4.600 4.600 0 0 1 12 7.200a4.600 4.600 0 0 1 8.200 2.600c0 6-8.200 10.700-8.200 10.700z'),
    info: '<circle cx="12" cy="12" r="8.700" fill="none" stroke="currentColor" stroke-width="1.9"/>' + S('M12 11v5.500', { w: 2 }) + '<circle cx="12" cy="7.800" r="1.200" fill="currentColor"/>',
    play: F('M7 4.600v14.800a1 1 0 0 0 1.500.9l12-7.400a1 1 0 0 0 0-1.700L8.500 3.700A1 1 0 0 0 7 4.600z'),
    pause: '<rect x="5.500" y="4" width="4.500" height="16" rx="1.400" fill="currentColor"/><rect x="14" y="4" width="4.500" height="16" rx="1.400" fill="currentColor"/>',
    fwd: F('M3 6.800v10.400a.9.9 0 0 0 1.400.8l7.200-5.200a.9.9 0 0 0 0-1.600L4.400 6a.9.9 0 0 0-1.400.8zM12.500 6.800v10.400a.9.9 0 0 0 1.400.8l7.200-5.200a.9.9 0 0 0 0-1.600L13.900 6a.9.9 0 0 0-1.400.8z'),
    back: F('M21 6.800v10.400a.9.9 0 0 1-1.400.8l-7.200-5.200a.9.9 0 0 1 0-1.600L19.600 6A.9.9 0 0 1 21 6.800zM11.500 6.800v10.400a.9.9 0 0 1-1.400.8L2.900 12.800a.9.9 0 0 1 0-1.600L10.100 6a.9.9 0 0 1 1.400.8z'),
    shuffle: S('M3 7h3c4.500 0 5.500 10 10 10h4M17 14l3 3-3 3M3 17h3c1.700 0 2.900-.8 3.800-2M14.200 9.200C15 8.400 15.900 7 17.500 7H21M17 4l3 3-3 3', { w: 1.9 }),
    repeat: S('M4 11V9.500A2.500 2.500 0 0 1 6.500 7H20M17 4l3 3-3 3M20 13v1.500a2.500 2.500 0 0 1-2.500 2.500H4M7 20l-3-3 3-3', { w: 1.9 }),
    bolt: F('M13.200 2 5 13.500h5.800L9.800 22 19 10.200h-5.600z'),
    photo: '<rect x="3" y="4.500" width="18" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="9" cy="10" r="1.700" fill="currentColor"/>' + S('M3.500 17l5-4.500 3.500 3 3-2.500 5.500 4.500', { w: 1.9 }),
    forYou: '<rect x="3.500" y="3.500" width="17" height="17" rx="4.200" fill="none" stroke="currentColor" stroke-width="1.9"/>' + S('M12 17.200s-4.200-2.500-4.200-5.600A2.300 2.300 0 0 1 12 10.400a2.300 2.300 0 0 1 4.200 1.200c0 3.100-4.200 5.600-4.200 5.600z', { w: 1.6 }),
    albums: '<rect x="4" y="9" width="16" height="11" rx="2.600" fill="none" stroke="currentColor" stroke-width="1.9"/>' + S('M6.500 6h11M8.800 3.200h6.400', { w: 1.9 }),
    note: S('M9 17.500V6.500l10-2v11') + '<circle cx="6.800" cy="17.800" r="2.600" fill="currentColor"/><circle cx="16.800" cy="15.800" r="2.600" fill="currentColor"/>',
    playCircle: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/>' + F('M10 8.300v7.400a.6.6 0 0 0 .9.5l5.800-3.700a.6.6 0 0 0 0-1L10.900 7.800a.6.6 0 0 0-.9.500z'),
    libNote: S('M4 7h8M4 12h8M4 17h4.500', { w: 2 }) + '<circle cx="16.200" cy="17" r="2.400" fill="currentColor"/>' + S('M18.600 17V6.500l3 .8', { w: 2 }),
    book: S('M12 6.800C9.700 5 6.200 4.600 3.200 5.200v13c3-.6 6.500-.2 8.800 1.600 2.300-1.800 5.800-2.200 8.800-1.600v-13c-3-.6-6.500-.2-8.800 1.600zM12 6.800v13', { w: 1.9 }),
    books: '<rect x="3.500" y="4" width="4.300" height="16" rx="1.200" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="9.500" y="4" width="4.300" height="16" rx="1.200" fill="none" stroke="currentColor" stroke-width="1.9"/>' + S('M16.300 5.800l3.800-1 3 14.200-3.800 1z', { w: 1.9 }),
    today: '<rect x="3.500" y="3.500" width="17" height="17" rx="3.800" fill="none" stroke="currentColor" stroke-width="1.9"/>' + S('M7.500 9h9M7.500 13h9M7.500 17h5', { w: 1.9 }),
    layers: S('M12 3.500 3 8.500l9 5 9-5zM3 12.500l9 5 9-5M3 16.500l9 5 9-5', { w: 1.8 }),
    flask: S('M9 3.500h6M10 3.500v5.500l-5 8.800a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-8.800V3.500M7.500 15h9', { w: 1.9 }),
    grid4: '<rect x="4" y="4" width="7" height="7" rx="1.800" fill="currentColor"/><rect x="13" y="4" width="7" height="7" rx="1.800" fill="currentColor"/><rect x="4" y="13" width="7" height="7" rx="1.800" fill="currentColor"/><rect x="13" y="13" width="7" height="7" rx="1.800" fill="currentColor"/>',
    folder: F('M3 7.500A2.500 2.500 0 0 1 5.500 5H9l2 2h7.500A2.500 2.500 0 0 1 21 9.500v8a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 17.500z'),
    doc: F('M7 2.500h6.500L19 8v11.500a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z'),
    lock: '<rect x="5.500" y="10.500" width="13" height="10" rx="2.600" fill="currentColor"/>' + S('M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500', { w: 2.100 }),
    torch: F('M8 2.500h8v4.200L14.300 9v11.500a1.800 1.800 0 0 1-1.800 1.800h-1a1.800 1.800 0 0 1-1.800-1.800V9L8 6.700z'),
    cam: F('M9 4.500 7.600 6.500H5.500A2.500 2.500 0 0 0 3 9v8.500A2.500 2.500 0 0 0 5.500 20h13a2.500 2.500 0 0 0 2.500-2.500V9a2.500 2.500 0 0 0-2.500-2.500h-2.100L15 4.500zM12 17.700a3.900 3.900 0 1 1 0-7.800 3.900 3.900 0 0 1 0 7.800z'),
    flip: S('M20 8.500A8.500 8.500 0 0 0 5.200 6.800M4 3.800v3.500h3.500M4 15.500A8.500 8.500 0 0 0 18.800 17.200M20 20.200v-3.500h-3.500', { w: 2 }),
    person: F('M12 12.200a4.600 4.600 0 1 0 0-9.200 4.600 4.600 0 0 0 0 9.200zM3.800 21c0-4 3.700-6.800 8.200-6.800s8.200 2.800 8.200 6.800z'),
    bubble: F('M12 3.800C6.800 3.800 2.800 7.100 2.800 11.300c0 2.200 1.100 4.100 2.900 5.500-.2 1.300-.9 2.700-1.900 3.700 2.200-.1 3.900-.9 5.200-2 .9.200 2 .4 3 .4 5.200 0 9.200-3.300 9.200-7.600S17.200 3.800 12 3.800z'),
    phone: F('M6.600 3.200 9.100 3l1.700 4.200-1.800 1.600c1 2.100 2.700 3.800 4.800 4.900l1.600-1.700 4.200 1.700-.2 2.500c-.1 1.600-1.400 2.800-3 2.700C10.600 18.400 5.400 13 4.200 6.300c-.2-1.600.8-2.900 2.400-3.100z'),
    video: '<rect x="2.500" y="6.500" width="13.500" height="11" rx="3.200" fill="currentColor"/>' + F('M17.800 10.800 21.500 8.400v7.200l-3.700-2.400z'),
    mail: '<rect x="3" y="5.500" width="18" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/>' + S('M4.500 8.500 12 13.500l7.500-5', { w: 1.9 }),
    send: S('M12 19.500V6M6.500 11.500 12 6l5.500 5.500', { w: 2.900 }),
    plane: F('M21.500 13v-1.800l-8-5V3.500a1.500 1.500 0 0 0-3 0v2.700l-8 5V13l8-2.400v4.800l-1.800 1.600v1.600l3.300-1 3.300 1v-1.600L13.500 15.400v-4.800z'),
    wifi: S('M2.500 9.300a14 14 0 0 1 19 0M5.700 12.800a9.300 9.300 0 0 1 12.600 0M8.900 16.200a4.700 4.700 0 0 1 6.200 0', { w: 2.200 }) + '<circle cx="12" cy="19.600" r="1.500" fill="currentColor"/>',
    bluetooth: S('M7 7.500l10 9L12 21V3l5 4.500-10 9', { w: 2 }),
    gear: '<circle cx="12" cy="12" r="5.600" fill="none" stroke="currentColor" stroke-width="3"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="10.600" y="1.800" width="2.800" height="4.200" rx=".9" fill="currentColor" transform="rotate(${a} 12 12)"/>`).join(''),
    sun: '<circle cx="12" cy="12" r="4" fill="currentColor"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="11.100" y="2.200" width="1.800" height="3.600" rx=".9" fill="currentColor" transform="rotate(${a} 12 12)"/>`).join(''),
    flower: [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="12" cy="6.800" rx="3" ry="4.800" fill="currentColor" opacity=".85" transform="rotate(${a} 12 12)"/>`).join(''),
    shield: F('M12 2.800 4.500 5.800v5.700c0 4.600 3.200 8.200 7.500 9.700 4.300-1.500 7.500-5.100 7.500-9.700V5.800z'),
    globe: '<circle cx="12" cy="12" r="8.800" fill="none" stroke="currentColor" stroke-width="1.9"/>' + S('M3.500 12h17M12 3.200c2.600 2.400 3.800 5.400 3.800 8.800s-1.200 6.400-3.800 8.800c-2.600-2.400-3.800-5.400-3.800-8.800S9.400 5.600 12 3.200z', { w: 1.700 }),
    calendar: '<rect x="3.500" y="5" width="17" height="15.500" rx="3.200" fill="none" stroke="currentColor" stroke-width="1.9"/>' + S('M3.500 10h17M8 3v4M16 3v4', { w: 1.900 }),
    layersMap: S('M12 3.500 3 8.500l9 5 9-5zM3 12.500l9 5 9-5', { w: 1.9 }),
    fit: S('M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7', { w: 2 }),
    star: F('M12 3.500l2.500 5.200 5.600.800-4.100 4 1 5.700L12 16.500l-5 2.700 1-5.700-4.100-4 5.600-.8z'),
    cap: F('M12 4.500 2 9.800l10 5.300 10-5.300z') + S('M6 12.300v4.400c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.400M21.500 10v5.500', { w: 1.700 }),
    airplaneSm: F('M21.500 13v-1.800l-8-5V3.500a1.500 1.500 0 0 0-3 0v2.700l-8 5V13l8-2.400v4.800l-1.800 1.600v1.600l3.300-1 3.300 1v-1.600L13.500 15.400v-4.800z'),
    code: S('M8.500 7 3.500 12l5 5M15.500 7l5 5-5 5M13.500 4.500l-3 15', { w: 2 }),
    chip: '<rect x="6.500" y="6.500" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="9.500" y="9.500" width="5" height="5" rx="1" fill="currentColor"/>' + S('M9.500 3v3.500M14.500 3v3.500M9.500 17.500V21M14.500 17.500V21M3 9.500h3.500M3 14.500h3.500M17.500 9.500H21M17.500 14.500H21', { w: 1.700 }),
    wrench: S('M14.500 6.500a4 4 0 0 0 4.800 5.300l-8.500 8.500a2.200 2.200 0 0 1-3.100-3.100l8.500-8.500A4 4 0 0 0 14.500 6.500z', { w: 1.900 }),
    check: S('M5 12.500l4.500 4.500L19 7.500', { w: 2.800 }),
    sparkle: F('M12 3l1.900 5.100L19 10l-5.100 1.900L12 17l-1.900-5.100L5 10l5.100-1.900zM18.500 15l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z'),
    bookmark: S('M6.500 4h11v16.500L12 16.500l-5.500 4z', { w: 1.9 }),
    house: F('M12 3.200 3 10.500V20a1 1 0 0 0 1 1h5.500v-6h5v6H20a1 1 0 0 0 1-1v-9.500z'),
    speaker: F('M4 9.500v5h3.500l4.500 3.800V5.700L7.500 9.500z'),
    speakerWave: F('M4 9.500v5h3.500l4.500 3.800V5.700L7.500 9.500z') + S('M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11', { w: 1.8 })
  };

  const ic = (name, size) => `<svg class="ic" viewBox="0 0 24 24" ${size ? `style="width:${size}px;height:${size}px"` : ''} aria-hidden="true">${G[name] || ''}</svg>`;

  /* ---------- Status bar pieces ---------- */
  const STATUS = {
    signal: '<svg viewBox="0 0 18 12" width="18" height="12"><g fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".9"/><rect x="5" y="5.500" width="3" height="6.500" rx=".9"/><rect x="10" y="3" width="3" height="9" rx=".9"/><rect x="15" y="0" width="3" height="12" rx=".9"/></g></svg>',
    wifi: '<svg viewBox="0 0 17 12" width="17" height="12"><g fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"><path d="M1.600 4.200a10 10 0 0 1 13.800 0"/><path d="M4.100 6.900a6.400 6.400 0 0 1 8.800 0"/></g><path d="M8.500 11.400 6.200 9a3.300 3.300 0 0 1 4.600 0z" fill="currentColor"/></svg>',
    battery: '<svg viewBox="0 0 27 13" width="27" height="13"><rect x=".5" y=".5" width="22" height="12" rx="3.800" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="19" height="9" rx="2.400" fill="currentColor"/><path d="M24 4.500v4c.9-.3 1.600-1.200 1.600-2s-.7-1.700-1.600-2z" fill="currentColor" opacity=".5"/></svg>'
  };

  /* ---------- App icons (60×60 artwork, clipped to a squircle by CSS) ---------- */
  let uid = 0;
  const A = {
    photos: u => `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><g transform="translate(30 30)">${
      ['#f7c531', '#f6903d', '#ee4f48', '#e0568f', '#a566d3', '#5b8def', '#3fc0b4', '#7ccf5a']
        .map((c, i) => `<ellipse cx="0" cy="-10.500" rx="7" ry="10.200" fill="${c}" opacity=".92" style="mix-blend-mode:multiply" transform="rotate(${i * 45})"/>`).join('')
    }</g></svg>`,
    camera: u => `<svg viewBox="0 0 60 60"><defs><linearGradient id="c${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e1e1e6"/><stop offset="1" stop-color="#9a9aa2"/></linearGradient><radialGradient id="l${u}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#5a6a8c"/><stop offset=".5" stop-color="#1a1d2a"/><stop offset="1" stop-color="#07080d"/></radialGradient></defs><rect width="60" height="60" fill="url(#c${u})"/><rect x="21" y="14" width="18" height="8" rx="3" fill="#2b2b30"/><rect x="8" y="18.500" width="44" height="28" rx="7" fill="#2b2b30"/><circle cx="30" cy="32.500" r="10.500" fill="#4a4a52"/><circle cx="30" cy="32.500" r="8.300" fill="url(#l${u})"/><circle cx="44.500" cy="24" r="1.800" fill="#ffd60a"/></svg>`,
    maps: u => `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#f2efe6"/><path d="M-2 40 30 62H-2z" fill="#bfe2a6"/><path d="M38 -2h24v26L50 18z" fill="#a9d3f3"/><path d="M-6 52 66 12" stroke="#fff" stroke-width="8"/><path d="M12 64 46 -4" stroke="#f7d35a" stroke-width="6.500"/><path d="M12 64 46 -4" stroke="#e8b932" stroke-width="1" opacity=".6"/><path d="M-4 22 40 34" stroke="#fff" stroke-width="4"/><circle cx="30" cy="31" r="10" fill="#fff"/><circle cx="30" cy="31" r="8" fill="#1d7bf2"/><path d="M35.500 25.500 25 30.500l4.200.4.600 4.200z" fill="#fff"/></svg>`,
    calendar: u => `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><text class="cal-dow" x="30" y="17" text-anchor="middle" font-size="9.500" font-weight="600" fill="#ff3b30" letter-spacing=".4">MON</text><text class="cal-day" x="30" y="47" text-anchor="middle" font-size="35" font-weight="300" fill="#1c1c1e">1</text></svg>`,
    notes: u => `<svg viewBox="0 0 60 60"><defs><linearGradient id="n${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#ffd23a"/></linearGradient></defs><rect width="60" height="60" fill="#fff"/><rect width="60" height="19" fill="url(#n${u})"/><path d="M0 19.500h60" stroke="#e8c13a" stroke-width="1"/><g stroke="#e4e4e8" stroke-width="1.400"><path d="M0 29h60M0 37h60M0 45h60M0 53h60"/></g><rect x="9" y="8" width="26" height="3" rx="1.500" fill="#b58a00" opacity=".55"/></svg>`,
    files: u => `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><rect x="9" y="13" width="23" height="14" rx="4.500" fill="#1d86f2"/><rect x="9" y="18" width="42" height="29" rx="5" fill="#1d86f2"/><rect x="9" y="25.500" width="42" height="21.500" rx="5" fill="#52a9ff"/></svg>`,
    books: u => `<svg viewBox="0 0 60 60"><defs><linearGradient id="b${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffaa3d"/><stop offset="1" stop-color="#f56a14"/></linearGradient></defs><rect width="60" height="60" fill="url(#b${u})"/><path d="M30 21.500c-4-3.200-10-3.800-16-2.800v24c6-1 12-.4 16 2.800 4-3.200 10-3.800 16-2.800v-24c-6-1-12-.4-16 2.800z" fill="#fff"/><path d="M30 21.500v24" stroke="#f77f26" stroke-width="1.800"/></svg>`,
    projects: u => `<svg viewBox="0 0 60 60"><defs><linearGradient id="p${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1ec8fb"/><stop offset="1" stop-color="#1a6cf0"/></linearGradient></defs><rect width="60" height="60" fill="url(#p${u})"/><g stroke="#fff" stroke-width="4.300" stroke-linecap="round" fill="none"><path d="M20 43.500 30 18.500 40 43.500"/><path d="M24.500 35.500h11"/></g></svg>`,
    contacts: u => `<svg viewBox="0 0 60 60"><defs><linearGradient id="k${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e3e8"/><stop offset="1" stop-color="#a9a9b0"/></linearGradient></defs><rect width="60" height="60" fill="url(#k${u})"/><circle cx="29" cy="24" r="8.500" fill="#fff"/><path d="M12 50c0-9.500 7-14.500 17-14.500S46 40.500 46 50z" fill="#fff"/><g><rect x="54" y="8" width="6" height="6" rx="1.500" fill="#ff9500"/><rect x="54" y="17" width="6" height="6" rx="1.500" fill="#ff3b30"/><rect x="54" y="26" width="6" height="6" rx="1.500" fill="#34c759"/><rect x="54" y="35" width="6" height="6" rx="1.500" fill="#007aff"/><rect x="54" y="44" width="6" height="6" rx="1.500" fill="#af52de"/></g></svg>`,
    settings: u => `<svg viewBox="0 0 60 60"><defs><linearGradient id="s${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3a3aa"/><stop offset="1" stop-color="#5f5f66"/></linearGradient></defs><rect width="60" height="60" fill="url(#s${u})"/><g transform="translate(30 30)"><circle r="13" fill="none" stroke="#e8e8ee" stroke-width="7"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="-3.200" y="-22" width="6.400" height="9" rx="1.800" fill="#e8e8ee" transform="rotate(${a})"/>`).join('')}<circle r="5.500" fill="#7d7d84"/></g></svg>`,
    messages: u => `<svg viewBox="0 0 60 60"><defs><linearGradient id="m${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#67ee7c"/><stop offset="1" stop-color="#0fbf2f"/></linearGradient></defs><rect width="60" height="60" fill="url(#m${u})"/><ellipse cx="30" cy="27.500" rx="21" ry="16.500" fill="#fff"/><path d="M13 47c4.800-1 8.800-3.700 11-8l-10-4.500c.6 4.200-.1 8.300-1 12.500z" fill="#fff"/></svg>`,
    safari: u => `<svg viewBox="0 0 60 60"><defs><linearGradient id="a${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dbe7f3"/></linearGradient><linearGradient id="f${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb3ff"/><stop offset="1" stop-color="#0a64ee"/></linearGradient></defs><rect width="60" height="60" fill="url(#a${u})"/><circle cx="30" cy="30" r="23.500" fill="url(#f${u})"/><g stroke="#fff" stroke-width="1.300" opacity=".9">${Array.from({ length: 12 }, (_, i) => `<path d="M30 8.500v3" transform="rotate(${i * 30} 30 30)"/>`).join('')}</g><polygon points="43,17 34.500,34.500 25.500,25.500" fill="#ff3b30"/><polygon points="17,43 25.500,25.500 34.500,34.500" fill="#fff"/></svg>`,
    spotify: u => `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#000"/><circle cx="30" cy="30" r="21" fill="#1ed760"/><g fill="none" stroke="#000" stroke-linecap="round"><path d="M18.500 23.500c9-2.600 19-1.800 25 2" stroke-width="3.600"/><path d="M19.500 31c7.500-2 15.500-1.300 21.500 2" stroke-width="3.100"/><path d="M20.500 37.800c6-1.500 12-1 17 1.700" stroke-width="2.600"/></g></svg>`,
    music: u => `<svg viewBox="0 0 60 60"><defs><linearGradient id="u${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a83"/><stop offset="1" stop-color="#f9203b"/></linearGradient></defs><rect width="60" height="60" fill="url(#u${u})"/><g fill="#fff" stroke="#fff"><path d="M27 41V19l19-4v22" fill="none" stroke-width="3.600" stroke-linejoin="round"/><path d="M27 26.500l19-4" stroke-width="4.200"/><ellipse cx="22" cy="41.500" rx="6.200" ry="5" stroke="none"/><ellipse cx="41" cy="37.500" rx="6.200" ry="5" stroke="none"/></g></svg>`
  };

  const appIcon = name => A[name] ? A[name](++uid) : '';

  window.IC = { ic, G, STATUS, appIcon };
})();
