// Only presentation behavior. No application API, analytics, or data collection.
const SITE_CONFIG = { sourceUrl: null, youtubeUrl: null };
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
function closeMenu(){nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); document.body.classList.remove('menu-open');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});
window.matchMedia('(min-width: 701px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
if(SITE_CONFIG.sourceUrl){const u=new URL(SITE_CONFIG.sourceUrl);if(u.protocol==='https:'){const old=document.querySelector('.actions button'),a=document.createElement('a');a.className='button';a.href=u.href;a.textContent='View Source Code';old.replaceWith(a);document.querySelector('#source-status').textContent='Live demo opens in a new tab';}}
// Add the approved YouTube URL above after the narrated/captioned video exists.
if(SITE_CONFIG.youtubeUrl){try{const u=new URL(SITE_CONFIG.youtubeUrl);const id=u.hostname==='youtu.be'?u.pathname.slice(1):['www.youtube.com','youtube.com'].includes(u.hostname)?u.searchParams.get('v'):null;if(id&&/^[A-Za-z0-9_-]{11}$/.test(id)){const slot=document.querySelector('#video-slot'),button=document.createElement('button');button.className='button primary';button.textContent='Load demonstration video';button.addEventListener('click',()=>{const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/'+id;iframe.title='DriveLens narrated demonstration';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';slot.replaceChildren(iframe);});slot.replaceChildren(button);}}catch{console.warn('Invalid demonstration URL; keeping placeholder.');}}
