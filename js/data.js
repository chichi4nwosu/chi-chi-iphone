/* =====================================================================
   data.js — EVERYTHING you will ever need to edit lives in this file.

   • Items marked  placeholder: true  are stand-ins I could not know
     (songs, books, notes, email, etc.). Replace them with the real thing
     and delete the `placeholder: true` line.
   • While CONFIG.showPlaceholders is true, placeholders are visible so you
     can see where things go. Set it to false before you publish and every
     placeholder (and every photo whose file is missing) is hidden.
   ===================================================================== */

window.DATA = (function () {

  const CONFIG = {
    showPlaceholders: true,       // ← flip to false before publishing
    ownerName: 'Chinualumogu Nwosu',
    nickname: 'Chi-Chi',
    deviceName: 'Chi-Chi’s iPhone',
    school: 'The University of Texas at Austin',
    program: 'Electrical & Computer Engineering',
    hometown: 'Texas',
    // Leave any of these as '' and that button simply won't appear.
    email: 'chi.wospilot@gmail.com',
    linkedin: 'https://www.linkedin.com/in/chinualumogu-nwosu-35a80227a',
    github: 'https://github.com/chichi4nwosu'
  };

  /* ---------------------------------------------------------------
     PHOTOS  →  put files in assets/photos/ and list them here.
     id:      unique short name (used by places below)
     src:     path to the file
     title:   caption headline
     place:   caption subline
     date:    'YYYY-MM-DD' (leave '' if unknown — nothing is invented)
     albums:  which albums it appears in
     --------------------------------------------------------------- */
  const P = (id, file, title, place, albums) => ({ id, src: 'assets/photos/' + file, title, place, date: '', albums });
  const PHOTOS = [
    P('portrait-01', 'portrait-01.jpg', 'Portrait', '', ['People']),
    P('portrait-02', 'portrait-02.JPG', 'Portrait', '', ['People']),
    P('portrait-03', 'portrait-03.JPG', 'Portrait', '', ['People']),
    P('ut-austin-01', 'ut-austin-01.JPG', 'Hook ’em', 'Austin, Texas', ['Austin']),
    P('ut-austin-02', 'ut-austin-02.JPG', 'Austin', 'Austin, Texas', ['Austin']),
    P('ut-austin-03', 'ut-austin-03.JPG', 'Austin', 'Austin, Texas', ['Austin']),
    P('campus-01', 'campus-01.JPG', 'Campus', 'The University of Texas at Austin', ['Austin']),
    P('campus-02', 'campus-02.JPG', 'Campus', 'The University of Texas at Austin', ['Austin']),
    P('terry-01', 'terry-01.jpg', 'Terry', '', ['Terry Scholars']),
    P('terry-02', 'terry-02.jpg', 'Terry', '', ['Terry Scholars']),
    P('terry-03', 'terry-03.jpg', 'Terry', '', ['Terry Scholars']),
    P('eng-01', 'eng.jpg', 'Engineering', '', ['Engineering']),
    P('eng-02', 'eng.JPEG', 'Engineering', '', ['Engineering']),
    P('brazil-01', 'brazil-01.jpg', 'Brazil', 'Brazil', ['Travel']),
    P('brazil-02', 'brazil-02.jpg', 'Brazil', 'Brazil', ['Travel']),
    P('brazil-03', 'brazil-03.jpg', 'Brazil', 'Brazil', ['Travel']),
    P('brazil-04', 'brazil-04.jpg', 'Brazil', 'Brazil', ['Travel']),
    P('brazil-05', 'brazil-05.jpg', 'Brazil', 'Brazil', ['Travel']),
    P('brazil-06', 'brazil-06.jpg', 'Brazil', 'Brazil', ['Travel']),
    P('brazil-07', 'brazil-07.jpg', 'Brazil', 'Brazil', ['Travel']),
    P('travel-01', 'travel-01.jpg', 'Travel', '', ['Travel']),
    P('travel-02', 'travel-02.jpg', 'Travel', '', ['Travel']),
    P('houston-01', 'houston-01.jpg', 'Houston', 'Houston, Texas', ['Texas']),
    P('friends-01', 'friends-01.JPG', 'Friends', '', ['People']),
    P('friends-02', 'friends-02.JPG', 'Friends', '', ['People']),
    P('friends-03', 'friends-03.jpg', 'Friends', '', ['People']),
    P('friends-04', 'friends-04.jpg', 'Friends', '', ['People']),
    P('friends-05', 'friends-05.JPG', 'Friends', '', ['People']),
    P('friends-06', 'friends-06.JPG', 'Friends', '', ['People']),
    P('friends-07', 'friends-07.JPG', 'Friends', '', ['People']),
    P('friends-08', 'friends-08.jpg', 'Friends', '', ['People']),
    P('friends-09', 'friends-09.jpg', 'Friends', '', ['People']),
    P('friends-10', 'friends-10.jpg', 'Friends', '', ['People']),
    P('friends-11', 'friends-11.JPG', 'Friends', '', ['People']),
    P('halloween-01', 'halloween-01.JPG', 'Halloween', '', ['Life']),
    P('halloween-02', 'halloween-02.JPG', 'Halloween', '', ['Life']),
    P('life-01', 'life-01.jpg', 'Life', '', ['Life']),
    P('life-02', 'life-02.JPG', 'Life', '', ['Life']),
    P('life-04', 'life-04.jpg', 'Life', '', ['Life'])
  ];

  /* ---------------------------------------------------------------
     PLACES (Maps)  →  coords are [latitude, longitude].
     kind: 'school' | 'home' | 'travel'   (changes the pin glyph)
     photos: list of photo ids from above
     Brazil is centred on the country because I don't know which city —
     change coords/zoom to the exact city whenever you like.
     --------------------------------------------------------------- */
  const PLACES = [
    { id: 'austin', name: 'Austin, Texas', subtitle: 'UT Austin · Cockrell School of Engineering', kind: 'school',
      coords: [30.2849, -97.7341], zoom: 12, date: '',
      description: 'Studying Electrical & Computer Engineering at The University of Texas at Austin.',
      photos: ['ut-austin-01', 'ut-austin-02', 'ut-austin-03', 'campus-01', 'campus-02'] },
    { id: 'houston', name: 'Houston, Texas', subtitle: 'Lone Star College', kind: 'home',
      coords: [29.7604, -95.3698], zoom: 10, date: '',
      description: 'Earned an A.S. in Computer Science from Lone Star College (May 2025).',
      photos: ['houston-01'] },
    { id: 'brazil', name: 'Brazil', subtitle: 'Travel memories', kind: 'travel',
      coords: [-14.235, -51.925], zoom: 4, date: '',
      description: 'Photos from my trip to Brazil.',
      photos: ['brazil-01', 'brazil-02', 'brazil-03', 'brazil-04', 'brazil-05', 'brazil-06', 'brazil-07'] },
    { id: 'tuscaloosa', name: 'Tuscaloosa, Alabama', subtitle: 'NSF REU · Summer 2026', kind: 'school',
      coords: [33.2098, -87.5692], zoom: 10, date: '2026-05-01',
      description: 'Undergraduate researcher through the National Science Foundation REU (May – July 2026), studying the security and resilience of vehicle perception systems.',
      photos: [] }
  ];

  /* ---------------------------------------------------------------
     PROJECTS (the App Store–style app)
     kind: 'Engineering' | 'Software' | 'Research'
     icon: two gradient colours + a glyph name from the list in apps-life.js
           (chip, bolt, code, flask, wrench, globe)
     --------------------------------------------------------------- */
  const GH = CONFIG.github;
  const PROJECTS = [
    { id: 'stovesense', name: 'StoveSense', subtitle: 'Camera + thermal sensing for cooking activity',
      kind: 'Research', featured: true,
      org: 'Human Signals Lab, UT Austin', role: 'Undergraduate Research Assistant', dates: 'Aug 2026 – Present',
      icon: { c1: '#ff9f43', c2: '#ee5a24', glyph: 'chip' },
      tags: ['Raspberry Pi', 'Computer vision', 'Thermal sensing', 'Embedded systems'],
      description: 'A Raspberry Pi–based multimodal sensing prototype that combines a camera and a thermal sensor to detect and analyze cooking activity.',
      highlights: ['Build the Raspberry Pi–based prototype that pairs a camera with a thermal sensor.',
        'Interface the sensor hardware with the Raspberry Pi.',
        'Collect and prepare image and thermal data for activity-recognition experiments.'],
      github: GH, demo: '', screenshots: [] },
    { id: 'adversarial-patches', name: 'Adversarial Patches vs. Traffic-Light Detectors', subtitle: 'NSF REU · Tuscaloosa, AL',
      kind: 'Research', featured: false,
      org: 'National Science Foundation REU', role: 'Undergraduate Researcher', dates: 'May 2026 – Jul 2026',
      icon: { c1: '#a29bfe', c2: '#6c5ce7', glyph: 'flask' },
      tags: ['YOLOv8', 'Adversarial ML', 'Python', 'Computer vision'],
      description: 'Research on the security and resilience of vehicle perception systems, testing how adversarial patches affect traffic-light detection.',
      highlights: ['Trained YOLOv8 traffic-light detectors on the LISA and BSTLD datasets.',
        'Generated white-box universal adversarial patches using gradient-based optimization in Python and evaluated their effect on detection.',
        'Presented findings on vulnerabilities in connected infrastructure to faculty and research peers.'],
      github: GH, demo: '', screenshots: [] },
    { id: 'v2g', name: 'Vehicle-to-Grid Systems Research', subtitle: 'Electric school bus networks',
      kind: 'Research', featured: false,
      org: 'UT Austin', role: 'Undergraduate Research Assistant (Dr. Javad Mohammadi)', dates: 'Sep 2025 – Sep 2026',
      icon: { c1: '#55efc4', c2: '#00b894', glyph: 'bolt' },
      tags: ['Vehicle-to-Grid', 'Energy systems', 'Research'],
      description: 'Research on how Vehicle-to-Grid systems can be deployed within electric school bus networks.',
      highlights: ['Contributed to research on the deployability of Vehicle-to-Grid systems within electric school bus networks.'],
      github: GH, demo: '', screenshots: [] },
    { id: 'well-log', name: 'Physics-Guided Well-Log Imputation', subtitle: '2026 Energy AI Hackathon',
      kind: 'Software', featured: false,
      org: 'Hildebrand Dept. of Petroleum and Geosystems Engineering, UT Austin', role: 'Hackathon participant', dates: '2026',
      icon: { c1: '#74b9ff', c2: '#0984e3', glyph: 'code' },
      tags: ['Energy AI', 'Data imputation', 'Auditability'],
      description: 'A method for filling in missing well-log data that preserves what was actually measured and logs every value it fills in.',
      highlights: ['Developed a physics-guided imputation method for missing well-log data: compressional and shear velocity, porosity, and gamma ray.',
        'Preserves measured values and logs every filled value for auditability.'],
      github: GH, demo: '', screenshots: [] },
    { id: 'watt-the-forty', name: 'Watt the Forty', subtitle: '2026 Switch Global Competition',
      kind: 'Engineering', featured: false,
      org: 'Switch Global Competition', role: 'Team project', dates: '2026',
      icon: { c1: '#fddb3a', c2: '#f0932b', glyph: 'globe' },
      tags: ['Energy innovation', 'Competition', 'Teamwork'],
      description: 'A team entry in a global energy-innovation competition sponsored by Enverus and Howard Energy Partners.',
      highlights: ['Advanced through Round 1 and Round 2 of the competition.'],
      github: GH, demo: '', screenshots: [] },
    { id: 'tiw', name: 'Texas Inventionworks Fabrication Lab', subtitle: '3D printing, laser cutting, and CNC',
      kind: 'Engineering', featured: false,
      org: 'Texas Inventionworks (TIW), UT Austin', role: 'Student Staff, Fabrication Lab', dates: 'Apr 2026 – Present',
      icon: { c1: '#fab1a0', c2: '#d63031', glyph: 'wrench' },
      tags: ['3D printing', 'Laser cutting', 'CNC machining', 'CAD'],
      description: 'Helping students turn designs into physical prototypes in UT Austin’s fabrication lab.',
      highlights: ['Operate industrial 3D printers, laser cutters, and CNC machines to build engineering prototypes for student design projects.',
        'Turn CAD models into manufacturable parts by selecting materials and machine settings, then iterate on fit and function.',
        'Troubleshoot fabrication issues and guide students through design-for-manufacturing decisions.'],
      github: GH, demo: '', screenshots: [] }
  ];

  /* ---------------------------------------------------------------
     MUSIC. Add `audio: 'assets/music/clip.mp3'` to a track to make it
     truly play. Without audio, the player still animates so the app feels
     alive, but no sound is produced.
     --------------------------------------------------------------- */
  const hue = str => { let h = 0; for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const T = (id, title, artist, album, duration, o = {}) => {
    const h = hue(artist + title);
    return Object.assign({ id, title, artist, album, duration, c1: `hsl(${h} 62% 52%)`, c2: `hsl(${(h + 45) % 360} 70% 22%)` }, o);
  };
  /* Album covers: save a square image as assets/covers/<id>.jpg (e.g. assets/covers/black.jpg)
     and it shows up automatically. Add  url: 'https://open.spotify.com/track/…'  for an exact
     Spotify link; without it, "Open in Spotify" searches for the song. */
  const TRACKS = [
    T('black', 'Black', 'Pearl Jam', 'Ten', 343, { c1: '#434343', c2: '#0f0f0f' }),
    T('supersonic', 'Supersonic', 'Oasis', 'Definitely Maybe', 283, { c1: '#5aa0d8', c2: '#1c3d5a' }),
    T('jamba', 'JAMBA', 'Tyler, the Creator', 'CHROMAKOPIA', 220, { c1: '#e9a23b', c2: '#8a3b12' }),
    T('in-your-love', 'In Your Love', 'Tyler Childers', 'Country Squire', 233, { c1: '#b8863f', c2: '#4a2f12' }),
    T('gbona', 'Gbona', 'Burna Boy', 'African Giant', 190, { c1: '#2fb673', c2: '#0b4d2d' }),
    // --- Top songs of 2026 ---
    T('say-it-aint-so', 'Say It Ain’t So - Original Mix', 'Weezer', 'Weezer', 259),
    T('interstate-love-song', 'Interstate Love Song - 2019 Remaster', 'Stone Temple Pilots', 'Purple (2019 Remaster)', 195),
    T('man-who-sold-the-world', 'The Man Who Sold The World - Live', 'Nirvana', 'MTV Unplugged In New York', 261),
    T('crab', 'Crab', 'Weezer', 'Weezer', 155),
    T('jigsaw', 'Jigsaw Falling Into Place', 'Radiohead', 'In Rainbows', 249),
    T('i-wanna-love-you-babe', 'I WANNA LOVE YOU BABE', 'LAUNDRY DAY', 'I WANNA LOVE YOU BABE', 274),
    T('across-the-sea', 'Across The Sea', 'Weezer', 'Pinkerton', 273),
    T('box-turtle', 'Box Turtle, Magnificent Isn’t She', 'Lady Radiator', 'Bounce Energy Hear Me Out', 315),
    T('my-heart', 'My Heart', 'Odeal', 'The Summer That Saved Me', 172),
    T('jeremy', 'Jeremy', 'Pearl Jam', 'Ten', 318),
    T('breathe', 'Breathe', 'Malcolm Todd', 'Breathe', 176),
    T('glorious-day', 'Glorious Day', 'Weezer', 'Weezer', 161),
    T('alien', 'ALIEN', 'LAUNDRY DAY', 'EARWORM', 199),
    T('big-empty', 'Big Empty - 2019 Remaster', 'Stone Temple Pilots', 'Purple (2019 Remaster)', 295)
    // TODO: Blood Orange song (title still needed)
  ];
  const PLAYLISTS = [
    { id: 'top-2026', name: 'Top Songs of 2026', desc: 'What I played the most',
      tracks: ['say-it-aint-so', 'interstate-love-song', 'man-who-sold-the-world', 'crab', 'jigsaw', 'i-wanna-love-you-babe', 'across-the-sea', 'box-turtle', 'my-heart', 'jeremy', 'breathe', 'glorious-day', 'alien', 'big-empty'], c1: '#1ed760', c2: '#0b5d2a' },
    { id: 'favorites', name: 'Chi-Chi’s Favorites', desc: 'On repeat',
      tracks: ['black', 'supersonic', 'jamba', 'in-your-love', 'gbona'], c1: '#8d67ab', c2: '#2a1a40' }
  ];

  /* BOOKS: status = 'reading' | 'want' | 'finished' */
  const BOOKS = [
    { id: 'b1', title: 'Things Fall Apart', author: 'Chinua Achebe', status: 'favorite', progress: 1, c1: '#d9822b', c2: '#7a2e0e', note: '' },
    { id: 'b2', title: 'Diary of a Wimpy Kid: Dog Days', author: 'Jeff Kinney', status: 'favorite', progress: 1, c1: '#f4d03f', c2: '#2e86c1', note: '' },
    { id: 'b3', title: 'The Chronicles of Narnia', author: 'C.S. Lewis', status: 'favorite', progress: 1, c1: '#5dade2', c2: '#1b3a6b', note: '' }
  ];

  /* FILES: each folder holds files. Add  url: 'assets/files/Resume.pdf'
     to make a file open for real. */
  const FOLDERS = [
    { id: 'resume',        name: 'Resume',        files: [ { name: 'Resume.pdf', kind: 'PDF Document', url: 'assets/files/Resume.pdf' } ] },
    { id: 'engineering',   name: 'Engineering',   files: [ { name: 'Engineering coursework', kind: 'Folder note', url: '', placeholder: true } ] },
    { id: 'research',      name: 'Research',      files: [ { name: 'StoveSense overview', kind: 'Document', url: '', placeholder: true } ] },
    { id: 'projects',      name: 'Projects',      files: [ { name: 'Project portfolio', kind: 'PDF Document', url: '', placeholder: true } ] },
    { id: 'scholarships',  name: 'Scholarships',  files: [ { name: 'Scholarships & awards', kind: 'Document', url: '', placeholder: true } ] },
    { id: 'organizations', name: 'Organizations', files: [ { name: 'Student organizations', kind: 'Document', url: '', placeholder: true } ] },
    { id: 'other',         name: 'Other',         files: [ { name: 'Other materials', kind: 'Document', url: '', placeholder: true } ] }
  ];

  /* NOTES: folder = one of NOTE_FOLDERS. body is an array of paragraphs. */
  const NOTE_FOLDERS = ['Goals', 'Ideas', 'Quotes', 'Reflections', 'Honors', 'Project Notes'];
  const NOTES = [
    { id: 'n1', folder: 'Reflections', title: 'A note to self', pinned: true, date: '',
      body: ['Stay curious. Make things. Ask better questions. Take the picture. Call home. Keep learning.'] },
    { id: 'n2', folder: 'Goals', title: 'Goals', date: '', placeholder: true,
      body: ['Write the goals you want visitors to see here.'] },
    { id: 'n3', folder: 'Ideas', title: 'Ideas worth exploring', date: '', placeholder: true,
      body: ['Sparks, sketches, and “what if” questions.'] },
    { id: 'n4', folder: 'Quotes', title: 'Quotes I keep', date: '', placeholder: true,
      body: ['Add a quote and who said it.'] },
    { id: 'n5', folder: 'Project Notes', title: 'Tools I work with', date: '',
      body: ['Hardware & embedded: Raspberry Pi, Arduino, embedded C, LC-3 assembly, sensor integration (camera, thermal imaging).',
        'Digital design: Verilog, Vivado, combinational and sequential logic.',
        'Fabrication: 3D printing, laser cutting, CNC machining, CAD-to-prototype.',
        'Programming: C, C++, Python, MATLAB, Java, JavaScript, C#.',
        'Sensing & ML: computer vision, thermal sensing, YOLOv8, adversarial ML.'] },
    { id: 'n6', folder: 'Honors', title: 'Scholar honors', date: '',
      body: ['Terry Scholar · Coca-Cola Scholar · CenterPoint Energy Scholar · Blacks at Microsoft Scholar · SWE Scholar · NASA High School Aerospace Scholar.'] }
  ];

  /* CALENDAR: calendars + dated events.  date 'YYYY-MM-DD', optional time '2:00 PM' */
  const CALENDARS = [
    { id: 'milestones', name: 'Milestones', color: '#ff3b30' },
    { id: 'academic',   name: 'Academic',   color: '#007aff' },
    { id: 'personal',   name: 'Personal',   color: '#34c759' }
  ];
  /* Dates come from the resume, which only lists months, so each is placed on the 1st. */
  const EVENTS = [
    { date: '2025-05-01', title: 'Finished A.S. in Computer Science', calendar: 'academic', notes: 'Lone Star College · month only' },
    { date: '2025-09-01', title: 'Started V2G systems research', calendar: 'academic', notes: 'UT Austin · month only' },
    { date: '2025-09-01', title: 'Became IEEE Corporate Liaison', calendar: 'milestones', notes: 'UT Austin · month only' },
    { date: '2026-04-01', title: 'Joined Texas Inventionworks staff', calendar: 'milestones', notes: 'Fabrication Lab · month only' },
    { date: '2026-04-01', title: 'Became NSBE Memberships Chair', calendar: 'milestones', notes: 'UT Austin · month only' },
    { date: '2026-05-01', title: 'NSF REU in Tuscaloosa begins', calendar: 'academic', notes: 'May – July 2026' },
    { date: '2026-08-01', title: 'Started StoveSense research', calendar: 'academic', notes: 'Human Signals Lab · month only' },
    { date: '2029-05-01', title: 'Expected graduation: B.S. ECE', calendar: 'milestones', notes: 'UT Austin · Minor in Business Foundations' }
  ];


  /* SAFARI */
  const FAVORITES = [
    { name: 'GitHub',   url: CONFIG.github,   color: '#24292f', mark: 'gh' },
    { name: 'LinkedIn', url: CONFIG.linkedin, color: '#0a66c2', mark: 'in' },
    { name: 'UT Austin', url: 'https://www.utexas.edu', color: '#bf5700', mark: 'UT' },
    { name: 'UT ECE', url: 'https://www.ece.utexas.edu', color: '#8a3b00', mark: 'ECE' }
  ];

  /* WALLPAPERS used by Settings */
  const WALLPAPERS = [
    { id: 'aurora',   name: 'Aurora' },
    { id: 'dusk',     name: 'Dusk' },
    { id: 'lagoon',   name: 'Lagoon' },
    { id: 'graphite', name: 'Graphite' }
  ];

  return { CONFIG, PHOTOS, PLACES, PROJECTS, TRACKS, PLAYLISTS, BOOKS, FOLDERS, NOTE_FOLDERS, NOTES, CALENDARS, EVENTS, FAVORITES, WALLPAPERS };
})();
