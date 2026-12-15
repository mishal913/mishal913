const theme=document.querySelector('#theme');
function refreshTheme(){
 const dark=document.documentElement.dataset.theme==='dark';
 theme.title=dark?'Switch to light mode':'Switch to dark mode';
 theme.setAttribute('aria-label',theme.title);
}
theme.addEventListener('click',()=>{
 const choice=document.documentElement.dataset.theme==='dark'?'light':'dark';
 try { localStorage.setItem('portfolio-theme', choice) } catch {}
 applyTheme(choice);
});
addEventListener('themechange',refreshTheme);
refreshTheme();
const nav=document.querySelector('nav'), menu=document.querySelector('#menu');
function toggleMenu(open){
 nav.classList.toggle('open', open);
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
 menu.querySelector('path').setAttribute('d', open?'M5 5l14 14M5 19 19 5':'M2 6h20M2 12h20M2 18h20');
}
menu.addEventListener('click',()=>{
 const open=!nav.classList.contains('open');
 toggleMenu(open);
 if(open)nav.querySelector('a').focus();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
});
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggleMenu(false)});
const layout=document.querySelectorAll('[data-view]');
function view(mode){
 document.querySelector('#cards').classList.toggle('list', mode==='list');
 layout.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.view===mode)));
}
layout.forEach(el=>el.addEventListener('click',()=>{view(el.dataset.view);try{localStorage.setItem('projectView',el.dataset.view)}catch{}}));
try{if(layout.length && localStorage.getItem('projectView')==='list')view('list')}catch{}
const copy=document.querySelector('#copy'),feedback=document.querySelector('#feedback');
let timer;
if(copy)copy.onclick=async()=>{
 clearTimeout(timer);
 const address=document.querySelector('.email-row a');
 try{
  await navigator.clipboard.writeText(address.textContent);
  feedback.textContent='Email copied';
 }catch{
  const range=document.createRange();
  range.selectNodeContents(address);
  const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
  feedback.textContent='Email selected. Use your device’s Copy command.';
 }
 timer=setTimeout(()=>feedback.textContent='',4500);
};
window.addEventListener('pageshow',()=>{toggleMenu(false); applyTheme()});
