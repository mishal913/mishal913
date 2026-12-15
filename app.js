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
const anchors=[...document.querySelectorAll('header a[href^="#"]:not(.logo)')];
function highlight(){
 let current=anchors.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=Math.min(190,innerHeight*.30)).pop()||anchors[0];
 if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)current=anchors.at(-1);
 anchors.forEach(a=>{if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',highlight,{passive:true});addEventListener('resize',highlight);highlight();
const layout=document.querySelectorAll('[data-view]');
function view(mode){
 document.querySelector('#cards').classList.toggle('list', mode==='list');
 layout.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.view===mode)));
}
layout.forEach(el=>el.addEventListener('click',()=>{view(el.dataset.view);try{localStorage.setItem('projectView',el.dataset.view)}catch{}}));
try{if(localStorage.getItem('projectView')==='list')view('list')}catch{}
const modal=document.querySelector('dialog'), panel=document.querySelector('#case');
const projectLinks=new Map();
let opener=null;
document.querySelectorAll('#cards article').forEach(article=>{
 const name=article.querySelector('h3').textContent;
 const code=article.querySelector('.links a:not(.read)'), launch=article.querySelector('.read');
 code.setAttribute('aria-label','Source code for '+name);
 launch.setAttribute('aria-label','View case study for '+name);
 projectLinks.set(article.dataset.project,()=>{

  const title=document.createElement('h2'); title.id='case-title';title.textContent=name;
  const link=code.cloneNode(true);link.className='btn primary';link.lastChild.textContent='View on GitHub';link.setAttribute('aria-label','View on GitHub · '+name);
  panel.replaceChildren(title,article.querySelector('template').content.cloneNode(true),link);
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
 });
});
function followLink(){
 const display=projectLinks.get(location.hash.slice(1));
 if(display)display();
 else if(modal.open)modal.close();
}
document.querySelectorAll('a.read').forEach(link=>{
 link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  e.preventDefault();
  opener=link;
  history.pushState({caseStudy:true},'',link.hash);
  followLink();
 });
});
function closeCase(){
 if(history.state?.caseStudy)history.back();
 else {
  const project=document.querySelector('[data-project="'+location.hash.slice(1)+'"]');
  history.replaceState(null,'','#projects');
  modal.close();
  (project||document.querySelector('#projects')).scrollIntoView({behavior:'instant'});
  project?.querySelector('.read').focus({preventScroll:true});
 }
}
modal.addEventListener('cancel',event=>{event.preventDefault();closeCase()});
modal.addEventListener('close',()=>{opener?.focus({preventScroll:true});opener=null});
window.addEventListener('hashchange',followLink);
window.addEventListener('popstate',followLink);
followLink();
modal.querySelector('.close').onclick=closeCase;
modal.addEventListener('click',e=>{
 const r=modal.getBoundingClientRect();
 if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closeCase();
});
const copy=document.querySelector('#copy'),feedback=document.querySelector('#feedback');
let timer;
copy.onclick=async()=>{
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
