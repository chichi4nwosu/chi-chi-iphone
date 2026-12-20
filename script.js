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

const apps = {
  photos:{title:'Photos',html:`
    <div class="hero-card"><h2>Library</h2><p>A few snapshots from the things that make life interesting. Replace these tiles with your own photos.</p></div>
    <div class="photo-grid">
      <div class="photo-tile">✦</div><div class="photo-tile">⌁</div><div class="photo-tile">☼</div>
      <div class="photo-tile">⌖</div><div class="photo-tile">✿</div><div class="photo-tile">◌</div>
      <div class="photo-tile">▧</div><div class="photo-tile">✧</div><div class="photo-tile">⌂</div>
    </div>
    <p class="muted" style="margin-top:12px">Trips · Campus · People · Little moments</p>`},
  camera:{title:'Camera',html:`
    <div class="camera-preview"><div><div class="camera-lens"></div>Camera roll coming into focus.</div></div>
    <p class="muted" style="margin-top:14px">Photography is one of the ways I pay attention to the world. This space can grow into a collection of favorite shots and camera gear.</p>`},
  maps:{title:'Maps',html:`
    <div class="map-panel"><span class="map-pin a"></span><span class="map-pin b"></span><span class="map-pin c"></span></div>
    <div class="section-label">Places in my story</div>
    <div class="row-card"><div class="row-icon">🤘</div><div class="row-copy"><strong>Austin, Texas</strong><small>School, projects, and everyday life</small></div><span class="chevron">›</span></div>
    <div class="row-card"><div class="row-icon">🇧🇷</div><div class="row-copy"><strong>Brazil</strong><small>A place I've had the chance to visit</small></div><span class="chevron">›</span></div>
    <div class="row-card"><div class="row-icon">📍</div><div class="row-copy"><strong>More places</strong><small>More pins and stories coming soon</small></div><span class="chevron">›</span></div>`},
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
  currentApp=name; appTitle.textContent=app.title; appContent.innerHTML=app.html;
  homeScreen.classList.add('hidden'); appScreen.classList.remove('hidden');
  document.getElementById('appTime').textContent=document.getElementById('statusTime').textContent;
  appContent.scrollTop=0;
}
function goHome(){
  appScreen.classList.add('hidden');homeScreen.classList.remove('hidden');currentApp=null;
}
document.querySelectorAll('[data-app]').forEach(btn=>btn.addEventListener('click',()=>openApp(btn.dataset.app)));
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
 const d=new Date();const t=d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:false});
 document.getElementById('statusTime').textContent=t;
 document.getElementById('appTime').textContent=t;
}
updateClock();setInterval(updateClock,30000);
