const greetings = [...document.querySelectorAll('.hello-word')];
let greetingIndex = 0;
let greetingTimer;
function cycleGreetings(){
  greetingTimer = setInterval(()=>{
    greetings[greetingIndex].classList.remove('active');
    greetingIndex = (greetingIndex + 1) % greetings.length;
    greetings[greetingIndex].classList.add('active');
  }, 1450);
}
cycleGreetings();

const welcomeScreen = document.getElementById('welcomeScreen');
const homeScreen = document.getElementById('homeScreen');
const appScreen = document.getElementById('appScreen');
const appContent = document.getElementById('appContent');
const appTitle = document.getElementById('appTitle');
let currentApp = null;

function unlock(){
  clearInterval(greetingTimer);
  welcomeScreen.classList.add('dismiss');
  setTimeout(()=>{
    welcomeScreen.classList.add('hidden');
    homeScreen.classList.remove('hidden');
  },450);
}
document.getElementById('unlockButton').addEventListener('click',unlock);
let touchStartY = 0;
welcomeScreen.addEventListener('touchstart',e=>touchStartY=e.changedTouches[0].screenY,{passive:true});
welcomeScreen.addEventListener('touchend',e=>{if(touchStartY-e.changedTouches[0].screenY>35)unlock();},{passive:true});
welcomeScreen.addEventListener('wheel',e=>{if(e.deltaY<0)unlock();},{passive:true});


// Add your own images to assets/photos and update these paths/captions.
// Keep filenames simple (for example, brazil-01.jpg).
const photoItems = [
  {src:'assets/photos/portrait-01.jpg', title:'A little bit of me', place:'Everyday moments', album:'People'},
  {src:'assets/photos/ut-austin-01.jpg', title:'Hook ’em', place:'Austin, Texas', album:'Austin'},
  {src:'assets/photos/brazil-01.jpg', title:'Brazil', place:'Brazil', album:'Travel'},
  {src:'assets/photos/friends-01.jpg', title:'Good company', place:'People who make it special', album:'People'},
  {src:'assets/photos/campus-01.jpg', title:'Campus days', place:'The University of Texas at Austin', album:'Austin'},
  {src:'assets/photos/travel-01.jpg', title:'Somewhere new', place:'Travel memories', album:'Travel'},
  {src:'assets/photos/engineering-01.jpg', title:'Making things', place:'Projects & engineering', album:'Life'},
  {src:'assets/photos/life-01.jpg', title:'Little moments', place:'Life lately', album:'Life'},
  {src:'assets/photos/brazil-02.jpg', title:'Out exploring', place:'Brazil', album:'Travel'}
];
const places = [
  {id:'austin',name:'Austin, Texas',subtitle:'School, projects, and everyday life',symbol:'🤘',photos:[1,4]},
  {id:'brazil',name:'Brazil',subtitle:'A place I got to experience',symbol:'🇧🇷',photos:[2,8]},
  {id:'texas',name:'Texas',subtitle:'Home state',symbol:'⭐',photos:[1,7]}
];
let slideItems = photoItems;
let slideIndex = 0;
function photoMarkup(item,index){
  return `<button class="photo-tile photo-button" data-photo-index="${index}" aria-label="Open ${item.title}"><img src="${item.src}" alt="${item.title}" loading="lazy"><span class="photo-fallback">${item.album==='Travel'?'✈':item.album==='Austin'?'🤘':'✦'}</span></button>`;
}
function photosHome(){
  return `<div class="ios-large-title">Photos</div>
    <div class="photos-toolbar"><span>Library</span><span class="photos-count">${photoItems.length} Photos</span></div>
    <div class="photo-grid ios-photo-grid">${photoItems.map(photoMarkup).join('')}</div>
    <div class="photos-tabbar"><span class="selected">▦<small>Library</small></span><span>◉<small>For You</small></span><span>▣<small>Albums</small></span><span>⌕<small>Search</small></span></div>`;
}
function mapsHome(){
  return `<div class="ios-large-title">Maps</div>
    <div class="maps-search">⌕ <span>Search Maps</span><span class="map-avatar">C</span></div>
    <div class="map-panel real-map-panel"><div class="map-road road-one"></div><div class="map-road road-two"></div><div class="map-water"></div><span class="map-pin a"></span><span class="map-pin b"></span><span class="map-pin c"></span><div class="map-label label-a">Austin</div><div class="map-label label-b">Brazil</div></div>
    <div class="maps-section-heading">Places in my story</div>
    <p class="maps-subtitle">Tap a place to explore the memories.</p>
    <div class="places-list">${places.map(place=>`<button class="place-row" data-place="${place.id}"><span class="place-symbol">${place.symbol}</span><span class="place-info"><strong>${place.name}</strong><small>${place.subtitle}</small></span><span class="place-arrow">›</span></button>`).join('')}</div>
    <div class="maps-tabbar"><span class="selected">Explore</span><span>Library</span><span>Guides</span></div>`;
}
function showSlideshow(items,title,subtitle='',startIndex=0){
  slideItems=items; slideIndex=startIndex; renderSlide(title,subtitle);
}
function renderSlide(title,subtitle=''){
  const item=slideItems[slideIndex];
  appContent.innerHTML=`<div class="slideshow-nav"><button class="text-action" data-action="slide-back">‹ ${title}</button><span>${slideIndex+1} of ${slideItems.length}</span></div>
    <div class="slideshow-photo"><img src="${item.src}" alt="${item.title}"><span class="photo-fallback">${item.album==='Travel'?'✈':'✦'}</span><button class="slide-arrow prev" data-action="slide-prev" aria-label="Previous photo">‹</button><button class="slide-arrow next" data-action="slide-next" aria-label="Next photo">›</button></div>
    <div class="slide-caption"><h2>${item.title}</h2><p>${item.place}</p>${subtitle?`<small>${subtitle}</small>`:''}</div>
    <div class="slide-dots">${slideItems.map((_,i)=>`<button class="${i===slideIndex?'active':''}" data-slide-to="${i}" aria-label="Photo ${i+1}"></button>`).join('')}</div>`;
  const img=appContent.querySelector('.slideshow-photo img');
  img.addEventListener('error',()=>img.classList.add('image-missing'));
}

const apps = {
  photos:{title:'Photos',html:photosHome()},
  camera:{title:'Camera',html:`
    <div class="camera-preview"><div><div class="camera-lens"></div>Camera roll coming into focus.</div></div>
    <p class="muted" style="margin-top:14px">Photography is one of the ways I pay attention to the world. This space can grow into a collection of favorite shots and camera gear.</p>`},
  maps:{title:'Maps',html:mapsHome()},
  music:{title:'Music',html:`
    <div class="hero-card"><div style="font-size:40px;margin-bottom:12px">♫</div><h2>On repeat</h2><p>A little soundtrack to the person behind the projects. Add your Spotify playlists and favorite artists here.</p><a class="link-button" href="https://open.spotify.com/" target="_blank" rel="noreferrer">Open Spotify ↗</a></div>
    <div class="section-label">The vibe</div><div class="row-card"><div class="row-icon">🎧</div><div class="row-copy"><strong>Currently listening</strong><small>Your current favorite goes here</small></div></div>`},
  projects:{title:'Projects',html:`
    <div class="hero-card"><h2>Things I've built.</h2><p>Hardware, software, and experiments that turn curiosity into something tangible.</p></div>
    <div class="row-card"><div class="row-icon">🌡️</div><div class="row-copy"><strong>StoveSense</strong><small>Camera + thermal sensing research project</small><span class="tag">Embedded systems</span><span class="tag">Computer vision</span></div><span class="chevron">›</span></div>
    <div class="row-card"><div class="row-icon">⚡</div><div class="row-copy"><strong>Energy access case competition</strong><small>Switch Global Competition · Peru</small><span class="tag">Energy systems</span><span class="tag">Research</span></div><span class="chevron">›</span></div>
    <div class="row-card"><div class="row-icon">⌘</div><div class="row-copy"><strong>More projects</strong><small>Add project write-ups, photos, and source code</small></div><span class="chevron">›</span></div>`},
  safari:{title:'Safari',html:`
    <div class="hero-card"><div class="row-icon" style="margin-bottom:12px">🧭</div><h2>Explore my corner of the internet.</h2><p>Find my work, professional profiles, and the places I show up online.</p></div>
    <div class="row-card"><div class="row-icon">in</div><div class="row-copy"><strong>LinkedIn</strong><small>Professional updates and experience</small></div><a class="chevron" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">↗</a></div>
    <div class="row-card"><div class="row-icon">⌘</div><div class="row-copy"><strong>GitHub</strong><small>Code and projects</small></div><a class="chevron" href="https://github.com/chichi4nwosu" target="_blank" rel="noreferrer">↗</a></div>`},
  books:{title:'Books',html:`
    <div class="hero-card"><h2>Reading list</h2><p>Books I'm reading, books I love, and ideas I want to keep thinking about.</p></div>
    <div class="row-card"><div class="row-icon">📖</div><div class="row-copy"><strong>Currently reading</strong><small>Add your current read here</small></div></div>
    <div class="row-card"><div class="row-icon">✍️</div><div class="row-copy"><strong>Books to revisit</strong><small>A growing list of favorites and recommendations</small></div></div>`},
  files:{title:'Files',html:`
    <div class="section-label">On my iPhone</div>
    <div class="row-card"><div class="row-icon">📄</div><div class="row-copy"><strong>Resume.pdf</strong><small>Professional experience and education</small></div><span class="chevron">›</span></div>
    <div class="row-card"><div class="row-icon">📊</div><div class="row-copy"><strong>Project portfolio</strong><small>Posters, reports, and presentations</small></div><span class="chevron">›</span></div>
    <div class="row-card"><div class="row-icon">📁</div><div class="row-copy"><strong>Documents</strong><small>Add downloadable files here</small></div><span class="chevron">›</span></div>`},
  notes:{title:'Notes',html:`
    <div class="note-paper"><strong>A note to self</strong><br><br>Stay curious. Make things. Ask better questions. Take the picture. Call home. Keep learning.<br><br><span style="color:#9a927c;font-size:11px">A few reminders for the road.</span></div>
    <div class="section-label">Pinned</div><div class="row-card"><div class="row-icon">📝</div><div class="row-copy"><strong>Ideas worth exploring</strong><small>Personal notes and little sparks of inspiration</small></div></div>`},
  calendar:{title:'Calendar',html:`
    <div class="hero-card"><div class="section-label" style="margin-top:0">A year of becoming</div><h2>Big things, little things.</h2><p>Milestones, conferences, deadlines, trips, and moments worth remembering.</p></div>
    <div class="row-card"><div class="row-icon">🎓</div><div class="row-copy"><strong>University of Texas at Austin</strong><small>Electrical & Computer Engineering</small></div></div>
    <div class="row-card"><div class="row-icon">🌎</div><div class="row-copy"><strong>Experiences & events</strong><small>Add dates and memories as they happen</small></div></div>`},
  research:{title:'Research',html:`
    <div class="hero-card"><h2>Curiosity, tested.</h2><p>Research interests and hands-on work at the intersection of hardware, sensing, and intelligent systems.</p></div>
    <div class="row-card"><div class="row-icon">📷</div><div class="row-copy"><strong>StoveSense</strong><small>Raspberry Pi, camera, and thermal sensing</small></div></div>
    <div class="row-card"><div class="row-icon">🔬</div><div class="row-copy"><strong>What I'm exploring</strong><small>Embedded systems · Robotics · Computer vision</small></div></div>`},
  contact:{title:'Contact',html:`
    <div class="profile-circle">CN</div><div class="hero-card"><h2>Let's connect.</h2><p>Have a project, opportunity, question, or just want to say hello? I'd love to hear from you.</p></div>
    <div class="row-card"><div class="row-icon">✉️</div><div class="row-copy"><strong>Email</strong><small>Add your preferred email address</small></div><span class="chevron">›</span></div>
    <div class="row-card"><div class="row-icon">in</div><div class="row-copy"><strong>LinkedIn</strong><small>Connect professionally</small></div><span class="chevron">›</span></div>
    <div class="row-card"><div class="row-icon">⌘</div><div class="row-copy"><strong>GitHub</strong><small>Explore my code</small></div><span class="chevron">›</span></div>`},
  messages:{title:'Messages',html:`
    <div class="hero-card"><h2>New message</h2><p>Starting a conversation is easy. Choose a place to reach me.</p></div>
    <div class="row-card"><div class="row-icon">✉️</div><div class="row-copy"><strong>Email Chi-Chi</strong><small>Open your email app to say hello</small></div><span class="chevron">›</span></div>
    <div class="row-card"><div class="row-icon">in</div><div class="row-copy"><strong>LinkedIn message</strong><small>Let's connect</small></div><span class="chevron">›</span></div>`},
  phone:{title:'Phone',html:`<div class="hero-card"><h2>Contacts</h2><p>For professional inquiries, email is the best way to reach me.</p></div><div class="row-card"><div class="row-icon">✉️</div><div class="row-copy"><strong>Email</strong><small>Add a public contact address</small></div></div>`},
  mail:{title:'Mail',html:`<div class="hero-card"><h2>Mail</h2><p>I'd love to hear from you. Add your public email address to the contact section when you're ready.</p></div>`},
  settings:{title:'Settings',html:`
    <div class="hero-card"><div class="profile-circle">CN</div><h2>Chi-Chi Nwosu</h2><p>Electrical & Computer Engineering · The University of Texas at Austin</p></div>
    <div class="row-card"><div class="row-icon">✈</div><div class="row-copy"><strong>About this iPhone</strong><small>Chi-Chi's personal website</small></div></div>
    <div class="row-card"><div class="row-icon">🌐</div><div class="row-copy"><strong>Languages</strong><small>English · Igbo · French · Portuguese · Spanish</small></div></div>
    <div class="row-card"><div class="row-icon">🔒</div><div class="row-copy"><strong>Privacy</strong><small>This is a public portfolio experience</small></div></div>`}
};

function openApp(name){
  const app=apps[name]; if(!app)return;
  currentApp=name; appScreen.dataset.app=name; appTitle.textContent=app.title; appContent.innerHTML=typeof app.html==='function'?app.html():app.html;
  appContent.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>img.classList.add('image-missing')));
  homeScreen.classList.add('hidden'); appScreen.classList.remove('hidden');
  document.getElementById('appTime').textContent=document.getElementById('statusTime').textContent;
  appContent.scrollTop=0;
}
function goHome(){
  appScreen.classList.add('hidden');homeScreen.classList.remove('hidden');currentApp=null;
}
document.querySelectorAll('[data-app]').forEach(btn=>btn.addEventListener('click',()=>openApp(btn.dataset.app)));
appContent.addEventListener('click',e=>{
  const photo=e.target.closest('[data-photo-index]');
  if(photo){showSlideshow(photoItems, 'Library','',Number(photo.dataset.photoIndex));return;}
  const placeButton=e.target.closest('[data-place]');
  if(placeButton){const place=places.find(p=>p.id===placeButton.dataset.place);showSlideshow(place.photos.map(i=>photoItems[i]),place.name,place.subtitle);return;}
  const action=e.target.closest('[data-action]')?.dataset.action;
  if(action==='slide-back'){appContent.innerHTML=currentApp==='maps'?mapsHome():photosHome();appContent.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>img.classList.add('image-missing')));}
  if(action==='slide-prev'){slideIndex=(slideIndex-1+slideItems.length)%slideItems.length;renderSlide(currentApp==='maps'?'Places':'Library');}
  if(action==='slide-next'){slideIndex=(slideIndex+1)%slideItems.length;renderSlide(currentApp==='maps'?'Places':'Library');}
  const dot=e.target.closest('[data-slide-to]');if(dot){slideIndex=Number(dot.dataset.slideTo);renderSlide(currentApp==='maps'?'Places':'Library');}
});
document.getElementById('backButton').addEventListener('click',goHome);
document.querySelector('.home-indicator').addEventListener('click',goHome);
document.getElementById('moreButton').addEventListener('click',()=>{});
appScreen.addEventListener('touchstart',e=>{window._touchY=e.changedTouches[0].screenY;},{passive:true});
appScreen.addEventListener('touchend',e=>{if(e.changedTouches[0].screenY-window._touchY>90)goHome();},{passive:true});

const now=new Date();
const weekday=now.toLocaleDateString('en-US',{weekday:'long'}).toUpperCase();
document.getElementById('dateDay').textContent=weekday;
document.getElementById('dateNumber').textContent=now.getDate();
function updateClock(){
 const d=new Date();const t=d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:true});
 document.getElementById('statusTime').textContent=t;
 document.getElementById('appTime').textContent=t;
 const lockClock=document.getElementById('lockClock');if(lockClock)lockClock.textContent=t;
}
const lockDate=document.getElementById('lockDate');if(lockDate)lockDate.textContent=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
updateClock();setInterval(updateClock,30000);
