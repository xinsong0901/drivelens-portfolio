// Only presentation behavior. No application API, analytics, or data collection.
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
function closeMenu(){nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); document.body.classList.remove('menu-open');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});
window.matchMedia('(min-width: 701px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
