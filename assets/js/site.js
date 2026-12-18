
(()=>{
const siteMenu=document.getElementById('site-menu');
document.addEventListener('click',event=>{if(siteMenu.open&&!siteMenu.contains(event.target))siteMenu.open=false;});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&siteMenu.open){siteMenu.open=false;siteMenu.querySelector('summary').focus();}});
siteMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{siteMenu.open=false;}));
const root=document.documentElement, theme=document.getElementById('theme'), preference=matchMedia('(prefers-color-scheme: dark)');
function setTheme(mode){root.dataset.theme=mode;document.querySelectorAll('img[data-light]').forEach(img=>img.src=mode==='dark'?img.dataset.dark:img.dataset.light);theme.querySelector('span').textContent=mode==='dark'?'Light mode':'Dark mode';theme.setAttribute('aria-label','Switch to '+(mode==='dark'?'light':'dark')+' theme');document.querySelector('meta[name=theme-color]').content=mode==='dark'?'#080808':'#ffffff';}
let saved;try{saved=localStorage.getItem('embi-theme')}catch(e){}setTheme(saved==='dark'||saved==='light'?saved:'dark');theme.hidden=false;theme.addEventListener('click',()=>{let mode=root.dataset.theme==='dark'?'light':'dark';setTheme(mode);try{localStorage.setItem('embi-theme',mode)}catch(e){}});
})();
