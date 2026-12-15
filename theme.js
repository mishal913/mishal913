const systemDark=window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme(preference){
 let value=preference;
 if(!value)try{value=localStorage.getItem('portfolio-theme')}catch{}
 const mode=['light','dark'].includes(value)?value:(systemDark.matches?'dark':'light');
 document.documentElement.dataset.theme=mode;
 document.documentElement.style.colorScheme=mode;
 window.dispatchEvent(new Event('themechange'));
}
applyTheme();
systemDark.addEventListener('change',()=>applyTheme());
window.addEventListener('storage',evt=>{
 if(evt.key==='portfolio-theme'||evt.key===null)applyTheme();
});
