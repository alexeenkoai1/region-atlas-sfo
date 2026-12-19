(()=>{
const root=document.documentElement,system=matchMedia('(prefers-color-scheme: dark)')
function read(){try{return localStorage.getItem('atlas-theme')||'dark'}catch{return 'dark'}}
let saved=read()
function apply(){
 const dark=saved==='auto'?system.matches:saved==='dark'
 root.dataset.theme=dark?'dark':'light'
 root.style.colorScheme=root.dataset.theme
 document.querySelector('[name="theme-color"]').content=dark?'#0c1012':'#f8faf7'
 document.querySelectorAll('[data-theme-label]').forEach(n=>{
   const label='Включить '+(dark?'светлую':'тёмную')+' тему'
   n.setAttribute('aria-label',label);n.setAttribute('title',label)
 })
}
function change(){
 saved=root.dataset.theme==='dark'?'light':'dark'
 try{localStorage.setItem('atlas-theme',saved)}catch{}
 apply()
}
window.toggleTheme=()=>{if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.startViewTransition(change);else change()}
window.syncTheme=apply
system.addEventListener?.('change',apply);apply()
})();
