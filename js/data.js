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
    showPlaceholders: false,      // true shows any leftover placeholder items; keep false when published
    ownerName: 'Chinualumogu Nwosu',
    nickname: 'Chi-Chi',
    deviceName: 'Chi-Chi’s iPhone',
    school: 'The University of Texas at Austin',
    program: 'Electrical & Computer Engineering',
    hometown: 'Texas',
    // Leave any of these as '' and that button simply won't appear.
    email: 'chi.wospilot@gmail.com',
    linkedin: 'https://www.linkedin.com/in/chinualumogu-nwosu-35a80227a',
    github: 'https://github.com/chichi4nwosu',
    spotify: 'https://open.spotify.com/user/u9o2ftvgftuucp4tnw4wx8d8y',
    instagram: 'https://www.instagram.com/chi_chi.nwosu/'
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
    P('terry-01', 'terry-01.jpg', 'Terry Scholars', '', ['Honors', 'Terry Scholars']),
    P('terry-02', 'terry-02.jpg', 'Terry Scholars', '', ['Honors', 'Terry Scholars']),
    P('terry-03', 'terry-03.jpg', 'Terry Scholars', '', ['Honors', 'Terry Scholars']),
    P('coke-01', 'coke-01.jpg', 'Coca-Cola Scholars', 'Atlanta, Georgia', ['Honors', 'Coca-Cola Scholars']),
    P('coke-02', 'coke-02.jpg', 'Coca-Cola Scholars', 'Atlanta, Georgia', ['Honors', 'Coca-Cola Scholars']),
    P('coke-03', 'coke-03.jpg', 'Coca-Cola Scholars', 'Atlanta, Georgia', ['Honors', 'Coca-Cola Scholars']),
    P('tusc', 'tusc.jpg', 'NSF REU Research Poster', 'Tuscaloosa, Alabama', ['Research']),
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
      description: 'My National Science Foundation REU (May – July 2026), researching the security and resilience of vehicle perception systems. This is my research poster.',
      photos: ['tusc'] },
    { id: 'atlanta', name: 'Atlanta, Georgia', subtitle: 'Coca-Cola Scholars', kind: 'school',
      coords: [33.749, -84.388], zoom: 10, date: '',
      description: 'Honored as a Coca-Cola Scholar.',
      photos: ['coke-01', 'coke-02', 'coke-03'] }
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
      github: 'https://github.com/amirmira1701/StoveSense', demo: '', screenshots: [] },
    { id: 'adversarial-patches', name: 'Adversarial Patch Attacks & Defenses for Traffic-Light Classification', subtitle: 'NSF REU · University of Alabama',
      kind: 'Research', featured: false,
      org: 'National Science Foundation REU · University of Alabama', role: 'Undergraduate Researcher', dates: 'May 2026 – Jul 2026',
      mentors: 'Sumaiya Tasneem, Dr. Ahmad Alsharif', funding: 'NSF Grant No. 2244371',
      icon: { c1: '#a29bfe', c2: '#6c5ce7', glyph: 'flask' },
      tags: ['YOLOv8', 'Adversarial ML', 'EOT patches', 'Python', 'BSTLD', 'LISA'],
      facts: [{ l: 'Accuracy under attack', v: '95.8% → 23.9%', s: 'BSTLD' }, { l: 'Attack success', v: '72.9% → 19.6%', s: 'TMR with defense' }],
      description: 'Can a printable sticker trick a traffic-light classifier into reading red as green? This research tested universal adversarial patches against YOLOv8 traffic-light models, then tested whether adversarial training can defend against them.',
      highlights: ['Trained YOLOv8m (COCO-pretrained) separately on the LISA (US) and BSTLD (EU) dashcam datasets.',
        'Built a white-box universal patch (125 × 125 px, targeted red → green) using 20-step PGD under Expectation over Transformation: random rotation, brightness, translation, and scale.',
        'The patch cut classification accuracy from 95.8% to 23.9% on BSTLD and from 96.4% to 24.5% on LISA.',
        'Adversarial training reduced the targeted misclassification rate from 72.9% to 19.6% (BSTLD) and from 70.8% to 18.3% (LISA).',
        'Presented the findings as a research poster to faculty and research peers.'],
      poster: 'assets/files/REU_Research_Poster.pdf',
      github: 'https://github.com/chichi4nwosu/traffic-light-adversarial-defense', demo: '', screenshots: [] },
    { id: 'v2g', name: 'Vehicle-to-Grid Systems Research', subtitle: 'Electric school bus networks',
      kind: 'Research', featured: false,
      org: 'UT Austin', role: 'Undergraduate Research Assistant (Dr. Javad Mohammadi)', dates: 'Sep 2025 – Sep 2026',
      icon: { c1: '#55efc4', c2: '#00b894', glyph: 'bolt' },
      tags: ['Vehicle-to-Grid', 'Energy systems', 'Research'],
      description: 'Research on how Vehicle-to-Grid systems can be deployed within electric school bus networks.',
      highlights: ['Contributed to research on the deployability of Vehicle-to-Grid systems within electric school bus networks.'],
      github: '', demo: '', screenshots: [] },
    { id: 'well-log', name: 'Physics-Guided Well-Log Imputation', subtitle: '2026 Energy AI Hackathon',
      kind: 'Software', featured: false,
      org: 'Hildebrand Dept. of Petroleum and Geosystems Engineering, UT Austin', role: 'Hackathon participant', dates: '2026',
      icon: { c1: '#74b9ff', c2: '#0984e3', glyph: 'code' },
      tags: ['Energy AI', 'Data imputation', 'Auditability'],
      description: 'A method for filling in missing well-log data that preserves what was actually measured and logs every value it fills in.',
      highlights: ['Developed a physics-guided imputation method for missing well-log data: compressional and shear velocity, porosity, and gamma ray.',
        'Preserves measured values and logs every filled value for auditability.'],
      github: '', demo: '', screenshots: [] },
    { id: 'watt-the-forty', name: 'Watt the Forty', subtitle: '2026 Switch Global Competition',
      kind: 'Engineering', featured: false,
      org: 'Switch Global Competition', role: 'Team project', dates: '2026',
      icon: { c1: '#fddb3a', c2: '#f0932b', glyph: 'globe' },
      tags: ['Energy innovation', 'Competition', 'Teamwork'],
      description: 'A team entry in a global energy-innovation competition sponsored by Enverus and Howard Energy Partners.',
      highlights: ['Advanced through Round 1 and Round 2 of the competition.'],
      github: 'https://github.com/chichi4nwosu/Watt-the-Frack', demo: '', screenshots: [] },
    { id: 'tiw', name: 'Texas Inventionworks Fabrication Lab', subtitle: '3D printing, laser cutting, and CNC',
      kind: 'Engineering', featured: false,
      org: 'Texas Inventionworks (TIW), UT Austin', role: 'Student Staff, Fabrication Lab', dates: 'Apr 2026 – Present',
      icon: { c1: '#fab1a0', c2: '#d63031', glyph: 'wrench' },
      tags: ['3D printing', 'Laser cutting', 'CNC machining', 'CAD'],
      description: 'Helping students turn designs into physical prototypes in UT Austin’s fabrication lab.',
      highlights: ['Operate industrial 3D printers, laser cutters, and CNC machines to build engineering prototypes for student design projects.',
        'Turn CAD models into manufacturable parts by selecting materials and machine settings, then iterate on fit and function.',
        'Troubleshoot fabrication issues and guide students through design-for-manufacturing decisions.'],
      github: '', demo: '', screenshots: [] }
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
    { id: 'b3', title: 'The Chronicles of Narnia', author: 'C.S. Lewis', status: 'favorite', progress: 1, c1: '#5dade2', c2: '#1b3a6b', note: '' },
    { id: 'b4', title: 'The Bible', author: 'Various authors', status: 'favorite', progress: 1, c1: '#2c2c34', c2: '#8a6d3b', note: '' },
    { id: 'b5', title: 'Ace of Spades', author: 'Faridah Àbíké-Íyímídé', status: 'favorite', progress: 1, c1: '#e74c3c', c2: '#1c1c24', note: '' },
    { id: 'b6', title: 'The Girl Who Fell Beneath the Sea', author: 'Axie Oh', status: 'favorite', progress: 1, c1: '#16a5a3', c2: '#2c3e8f', note: '' }
  ];

  /* FILES: each folder holds files. Add  url: 'assets/files/Resume.pdf'
     to make a file open for real. */
  const REPO = (n, u) => ({ name: n, kind: 'GitHub repository', url: u });
  const FOLDERS = [
    { id: 'resume', name: 'Resume', files: [ { name: 'Resume.pdf', kind: 'PDF Document', url: 'assets/files/Resume.pdf' } ] },
    { id: 'engineering', name: 'Engineering', files: [
      { name: 'ECE 316 · Digital Logic Design', kind: 'Coursework', desc: 'The University of Texas at Austin · Cockrell School of Engineering' },
      { name: 'ECE 411 · Circuit Theory', kind: 'Coursework', desc: 'The University of Texas at Austin · Cockrell School of Engineering' },
      { name: 'ECE 306 · Introduction to Computing', kind: 'Coursework', desc: 'LC-3 Assembly · The University of Texas at Austin' },
      { name: 'ECE 319K · Introduction to Embedded Systems', kind: 'Coursework', desc: 'The University of Texas at Austin · Cockrell School of Engineering' } ] },
    { id: 'research', name: 'Research', files: [
      { name: 'REU Research Poster.pdf', kind: 'PDF Document', url: 'assets/files/REU_Research_Poster.pdf', desc: 'Adversarial Patch Attacks and Defenses for Traffic-Light Classification · NSF REU, University of Alabama' },
      REPO('Traffic-light adversarial defense', 'https://github.com/chichi4nwosu/traffic-light-adversarial-defense'),
      REPO('StoveSense', 'https://github.com/amirmira1701/StoveSense') ] },
    { id: 'projects', name: 'Projects', files: [ REPO('Watt the Forty', 'https://github.com/chichi4nwosu/Watt-the-Frack') ] },
    { id: 'scholarships', name: 'Scholarships', files: [
      { name: 'Terry Scholar', kind: 'Honor' }, { name: 'Coca-Cola Scholar', kind: 'Honor' }, { name: 'CenterPoint Energy Scholar', kind: 'Honor' },
      { name: 'Blacks at Microsoft Scholar', kind: 'Honor' }, { name: 'SWE Scholar', kind: 'Honor' }, { name: 'NASA High School Aerospace Scholar', kind: 'Honor' } ] },
    { id: 'organizations', name: 'Organizations', files: [
      { name: 'IEEE · Corporate Liaison', kind: 'UT Austin · Sep 2025 – Present', desc: 'Coordinate outreach to 40+ corporate partners for technical talks, workshops, and recruiting events serving 500+ members.' },
      { name: 'NSBE · Memberships Chair', kind: 'UT Austin · Apr 2026 – Present', desc: 'Lead recruitment, onboarding, and retention for 250+ active members.' },
      { name: 'Society of Women Engineers', kind: 'Organization' } ] },
    { id: 'other', name: 'Other', files: [
      { name: 'Engineering Extern · ConocoPhillips', kind: 'Experience' }, { name: 'Engineering Extern · Hewlett Packard Enterprise', kind: 'Experience' },
      { name: 'Coding Coach · iCode Cypress', kind: 'Experience' }, { name: 'Adobe Student Ambassador', kind: 'Program' },
      { name: 'Code2College', kind: 'Program' }, { name: 'MIT Lincoln Laboratory Cipher', kind: 'Program' } ] }
  ];

  /* NOTES: folder = one of NOTE_FOLDERS. body is an array of paragraphs. */
  const NOTE_FOLDERS = ['Goals', 'Ideas', 'Quotes', 'Reflections', 'Honors', 'Project Notes'];
  const NOTES = [
    { id: 'n1', folder: 'Reflections', title: 'A note to self', pinned: true, date: '',
      body: ['Stay curious. Make things. Ask better questions. Take the picture. Call home. Keep learning.'] },
    { id: 'n2', folder: 'Goals', title: 'My goals', pinned: true, date: '',
      body: ['Finish my B.S. in Electrical & Computer Engineering at UT Austin, with a minor in Business Foundations. Expected May 2029.',
        'Find a way to keep learning ECE after I graduate. More classes, more research, more building.',
        'Stay curious, keep making things, and keep the goal in sight.'] },
    { id: 'n3', folder: 'Ideas', title: 'Toasters with legs', date: '',
      body: ['What if toasters had legs?',
        'When your bread is ready, the toaster walks over and hands it to you. No more waiting in the kitchen.'] },
    { id: 'n8', folder: 'Ideas', title: 'Twerking: the new thing for 2027', date: '',
      body: ['Let’s make twerking the new thing for 2027.',
        'As in: “Oh, you’re twerking.”'] },
    { id: 'n7', folder: 'Reflections', title: '2026', pinned: true, date: '',
      body: ['2026 was a lot, in the best way. I got to do an NSF REU, work on StoveSense, help students build things at the Texas Inventionworks fab lab, serve in IEEE and NSBE, and compete in Switch Global.',
        'I’m grateful for all of it, and I want to stay humble about it. None of it happened by myself, and none of it makes me done.',
        'The easy trap is getting distracted by everything that’s shiny. The goal hasn’t changed: finish my ECE degree with the business minor, and keep learning.',
        'Stay humble. Stay focused. Remember the goal.'] },
    { id: 'n4', folder: 'Quotes', title: 'Quotes I keep', date: '',
      body: ['“Proverbs are the palm-oil with which words are eaten.” — Chinua Achebe, Things Fall Apart',
        '“Every day it gets a little easier.” — the jogging baboon, BoJack Horseman',
        '“You have no enemies.” — Thors, Vinland Saga',
        '“I’m gonna be King of the Pirates!” — Monkey D. Luffy, One Piece'] },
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
    { name: 'Instagram', url: CONFIG.instagram, color: 'linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)', mark: 'IG' },
    { name: 'Spotify', url: CONFIG.spotify, color: '#1ed760', mark: '♪' },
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
