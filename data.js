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
    email: '',                                       // e.g. 'you@utexas.edu'
    linkedin: '',                                    // e.g. 'https://www.linkedin.com/in/your-handle'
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
  const PHOTOS = [
    { id: 'portrait-01',    src: 'assets/photos/portrait-01.jpg',    title: 'A little bit of me',  place: 'Everyday moments',                  date: '', albums: ['People'] },
    { id: 'ut-austin-01',   src: 'assets/photos/ut-austin-01.jpg',   title: 'Hook ’em',            place: 'Austin, Texas',                     date: '', albums: ['Austin'] },
    { id: 'brazil-01',      src: 'assets/photos/brazil-01.jpg',      title: 'Brazil',              place: 'Brazil',                            date: '', albums: ['Travel'] },
    { id: 'friends-01',     src: 'assets/photos/friends-01.jpg',     title: 'Good company',        place: 'People who make it special',        date: '', albums: ['People'] },
    { id: 'campus-01',      src: 'assets/photos/campus-01.jpg',      title: 'Campus days',         place: 'The University of Texas at Austin', date: '', albums: ['Austin'] },
    { id: 'travel-01',      src: 'assets/photos/travel-01.jpg',      title: 'Somewhere new',       place: 'Travel memories',                   date: '', albums: ['Travel'] },
    { id: 'engineering-01', src: 'assets/photos/engineering-01.jpg', title: 'Making things',       place: 'Projects & engineering',            date: '', albums: ['Life'] },
    { id: 'life-01',        src: 'assets/photos/life-01.jpg',        title: 'Little moments',      place: 'Life lately',                       date: '', albums: ['Life'] },
    { id: 'brazil-02',      src: 'assets/photos/brazil-02.jpg',      title: 'Out exploring',       place: 'Brazil',                            date: '', albums: ['Travel'] }
  ];

  /* ---------------------------------------------------------------
     PLACES (Maps)  →  coords are [latitude, longitude].
     kind: 'school' | 'home' | 'travel'   (changes the pin glyph)
     photos: list of photo ids from above
     Brazil is centred on the country because I don't know which city —
     change coords/zoom to the exact city whenever you like.
     --------------------------------------------------------------- */
  const PLACES = [
    { id: 'austin', name: 'Austin, Texas', subtitle: 'School, projects, and everyday life', kind: 'school',
      coords: [30.2849, -97.7341], zoom: 12, date: '',
      description: 'Studying Electrical & Computer Engineering at The University of Texas at Austin.',
      photos: ['ut-austin-01', 'campus-01'] },
    { id: 'texas', name: 'Texas', subtitle: 'Home state', kind: 'home',
      coords: [31.2, -99.3], zoom: 6, date: '',
      description: 'Where I’m from.',
      photos: ['ut-austin-01', 'engineering-01'] },
    { id: 'brazil', name: 'Brazil', subtitle: 'A place I got to experience', kind: 'travel',
      coords: [-14.235, -51.925], zoom: 4, date: '',
      description: 'Travel memories from Brazil.',
      photos: ['brazil-01', 'brazil-02'] }
  ];

  /* ---------------------------------------------------------------
     PROJECTS (the App Store–style app)
     kind: 'Engineering' | 'Software' | 'Research'
     icon: two gradient colours + a glyph name from the list in apps-life.js
           (chip, bolt, code, flask, wrench, globe)
     --------------------------------------------------------------- */
  const PROJECTS = [
    { id: 'stovesense', name: 'StoveSense', subtitle: 'Camera + thermal sensing research project',
      kind: 'Research', featured: true,
      icon: { c1: '#ff9f43', c2: '#ee5a24', glyph: 'chip' },
      tags: ['Embedded systems', 'Computer vision', 'Raspberry Pi'],
      description: 'A research project that uses a camera and thermal sensing, built on a Raspberry Pi.',
      github: '', demo: '', screenshots: [] },
    { id: 'switch-peru', name: 'Energy Access Case Competition', subtitle: 'Switch Global Competition · Peru',
      kind: 'Research', featured: false,
      icon: { c1: '#fddb3a', c2: '#f0932b', glyph: 'bolt' },
      tags: ['Energy systems', 'Research'],
      description: 'An energy-access case competition through Switch Global Competition, focused on Peru.',
      github: '', demo: '', screenshots: [] },
    { id: 'next-project', name: 'Your next project', subtitle: 'Add a write-up, photos, and source code',
      kind: 'Software', featured: false, placeholder: true,
      icon: { c1: '#5ac8fa', c2: '#007aff', glyph: 'code' },
      tags: ['Add technologies'],
      description: 'Replace this entry in js/data.js with a real project: a description, the technologies you used, screenshots, and links to GitHub or a live demo.',
      github: '', demo: '', screenshots: [] }
  ];

  /* ---------------------------------------------------------------
     MUSIC. Add `audio: 'assets/music/clip.mp3'` to a track to make it
     truly play. Without audio, the player still animates so the app feels
     alive, but no sound is produced.
     --------------------------------------------------------------- */
  const TRACKS = [
    { id: 't1', title: 'Black', artist: 'Pearl Jam', album: 'Ten', duration: 343, c1: '#434343', c2: '#0f0f0f' },
    { id: 't2', title: 'Supersonic', artist: 'Oasis', album: 'Definitely Maybe', duration: 283, c1: '#5aa0d8', c2: '#1c3d5a' },
    { id: 't3', title: 'JAMBA', artist: 'Tyler, the Creator', album: 'CHROMAKOPIA', duration: 220, c1: '#e9a23b', c2: '#8a3b12' },
    { id: 't4', title: 'In Your Love', artist: 'Tyler Childers', album: 'Country Squire', duration: 233, c1: '#b8863f', c2: '#4a2f12' },
    { id: 't5', title: 'Gbona', artist: 'Burna Boy', album: 'African Giant', duration: 190, c1: '#2fb673', c2: '#0b4d2d' }
    // TODO: Blood Orange song (title still needed)
  ];
  const PLAYLISTS = [
    { id: 'p1', name: 'Chi-Chi’s Favorites', desc: 'On repeat', tracks: ['t1', 't2', 't3', 't4', 't5'], c1: '#1ed760', c2: '#0b5d2a' }
  ];

  /* BOOKS: status = 'reading' | 'want' | 'finished' */
  const BOOKS = [
    { id: 'b1', title: 'Book Title', author: 'Author Name', status: 'reading',  progress: 0.35, c1: '#ff9f0a', c2: '#ff453a', note: 'Add a sentence about why you picked this one up.', placeholder: true },
    { id: 'b2', title: 'Another Great Read', author: 'Author Name', status: 'want',     progress: 0, c1: '#64d2ff', c2: '#0a84ff', note: 'On the list.', placeholder: true },
    { id: 'b3', title: 'A Favorite', author: 'Author Name', status: 'finished', progress: 1, c1: '#bf5af2', c2: '#5e5ce6', note: 'One I keep going back to.', placeholder: true },
    { id: 'b4', title: 'Recommended to Me', author: 'Author Name', status: 'want',     progress: 0, c1: '#30d158', c2: '#0a84ff', note: 'A recommendation from a friend.', placeholder: true }
  ];

  /* FILES: each folder holds files. Add  url: 'assets/files/Resume.pdf'
     to make a file open for real. */
  const FOLDERS = [
    { id: 'resume',        name: 'Resume',        files: [ { name: 'Resume.pdf', kind: 'PDF Document', url: '', placeholder: true } ] },
    { id: 'engineering',   name: 'Engineering',   files: [ { name: 'Engineering coursework', kind: 'Folder note', url: '', placeholder: true } ] },
    { id: 'research',      name: 'Research',      files: [ { name: 'StoveSense overview', kind: 'Document', url: '', placeholder: true } ] },
    { id: 'projects',      name: 'Projects',      files: [ { name: 'Project portfolio', kind: 'PDF Document', url: '', placeholder: true } ] },
    { id: 'scholarships',  name: 'Scholarships',  files: [ { name: 'Scholarships & awards', kind: 'Document', url: '', placeholder: true } ] },
    { id: 'organizations', name: 'Organizations', files: [ { name: 'Student organizations', kind: 'Document', url: '', placeholder: true } ] },
    { id: 'other',         name: 'Other',         files: [ { name: 'Other materials', kind: 'Document', url: '', placeholder: true } ] }
  ];

  /* NOTES: folder = one of NOTE_FOLDERS. body is an array of paragraphs. */
  const NOTE_FOLDERS = ['Goals', 'Ideas', 'Quotes', 'Reflections', 'Project Notes'];
  const NOTES = [
    { id: 'n1', folder: 'Reflections', title: 'A note to self', pinned: true, date: '',
      body: ['Stay curious. Make things. Ask better questions. Take the picture. Call home. Keep learning.'] },
    { id: 'n2', folder: 'Goals', title: 'Goals', date: '', placeholder: true,
      body: ['Write the goals you want visitors to see here.'] },
    { id: 'n3', folder: 'Ideas', title: 'Ideas worth exploring', date: '', placeholder: true,
      body: ['Sparks, sketches, and “what if” questions.'] },
    { id: 'n4', folder: 'Quotes', title: 'Quotes I keep', date: '', placeholder: true,
      body: ['Add a quote and who said it.'] },
    { id: 'n5', folder: 'Project Notes', title: 'Project notes', date: '', placeholder: true,
      body: ['Lessons learned, bugs squashed, next steps.'] }
  ];

  /* CALENDAR: calendars + dated events.  date 'YYYY-MM-DD', optional time '2:00 PM' */
  const CALENDARS = [
    { id: 'milestones', name: 'Milestones', color: '#ff3b30' },
    { id: 'academic',   name: 'Academic',   color: '#007aff' },
    { id: 'personal',   name: 'Personal',   color: '#34c759' }
  ];
  const EVENTS = [
    { date: '2026-09-01', title: 'Add your first milestone', calendar: 'milestones', notes: 'Edit EVENTS in js/data.js.', placeholder: true },
    { date: '2026-10-12', title: 'Add an academic event',   calendar: 'academic',   time: '2:00 PM', placeholder: true },
    { date: '2026-11-20', title: 'Add a personal moment',   calendar: 'personal',   placeholder: true }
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
