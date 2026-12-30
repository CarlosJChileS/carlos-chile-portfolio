const preference=matchMedia('(prefers-color-scheme: dark)')
const toggle=document.querySelector('#theme')
let chosen
try{chosen=localStorage.getItem('portfolio-theme')}catch{}
function applyTheme(){
 const dark=(chosen || (preference.matches ? 'dark' : 'light')) === 'dark'
 document.documentElement.dataset.theme=dark?'dark':'light'
 const spanish=new URLSearchParams(location.search).get('lang')==='es'
 toggle.removeAttribute('aria-pressed')
 toggle.firstElementChild.textContent=dark?'☀':'☾'
 toggle.lastElementChild.textContent=spanish?(dark?'Modo claro':'Modo oscuro'):(dark?'Light mode':'Dark mode')
}
toggle.addEventListener('click',()=>{
 chosen=document.documentElement.dataset.theme==='dark'?'light':'dark'
 try{localStorage.setItem('portfolio-theme',chosen)}catch{}
 applyTheme()
})
preference.addEventListener('change',applyTheme)
applyTheme()
