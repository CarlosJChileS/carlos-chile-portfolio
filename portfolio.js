const pdf=document.createElement('a')
pdf.href=tr('Carlos-Chile-en.pdf','Carlos-Chile-es.pdf')
pdf.download=''
pdf.textContent=tr('Download résumé ↓','Descargar CV ↓')
document.querySelector('#contact h2').after(pdf)
lang.onclick=()=>{
 const u=new URL(es?(location.protocol==='file:'?'index.html':'/'):'index-es.html',location.href)
 u.search=location.search
 u.searchParams.delete('lang')
 u.hash=location.hash
 location.href=u
}

const previews = []
const shots = {
 RastroSeguro:0, 'Brecha Tecnológica en el Ecuador':1, 'ExposIA':2,
 AlertaViva:3, ILIA:4, Yapa:6, WatchHub:7, 'Aristóteles':9,
 'MCP Leyes Ecuador para Desarrolladores':5, MedicIAna:8, SIAP:10, 'Dashboard Ambiental':11, 'LearnPro Academy':12, TaskMate:13, 'AI or Real?':14
}
const viewer=document.createElement('dialog')
viewer.className='viewer'
viewer.setAttribute('aria-labelledby','shot-name')
viewer.innerHTML=`<div><strong id="shot-name"></strong><button aria-label="${tr('Close','Cerrar')}">×</button></div>
<img alt=""><div><button aria-label="${tr('Previous','Anterior')}">←</button><span aria-live="polite"></span><a class="shot-original" target="_blank" rel="noopener noreferrer">${tr('Open full image','Abrir imagen completa')} ↗</a><button aria-label="${tr('Next','Siguiente')}">→</button></div>`
document.body.append(viewer)
const [closeShot,prevShot,nextShot]=viewer.querySelectorAll('button')
const large=viewer.querySelector('img')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let current=0
let activeShots=previews
function showShot(n, collection=previews){
 activeShots=collection
 current=(n+activeShots.length)%activeShots.length
 const {name,src}=activeShots[current]
 large.src=src
 viewer.querySelector('.shot-original').href=src
 large.alt=name
 viewer.querySelector('strong').textContent=name
 viewer.querySelector('span').textContent=`${current+1} / ${activeShots.length}`
 if(!viewer.open)viewer.showModal()
 if(!reduced.matches)large.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:230})
}
closeShot.onclick=()=>viewer.close()
prevShot.onclick=()=>showShot(current-1,activeShots)
nextShot.onclick=()=>showShot(current+1,activeShots)
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
viewer.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  showShot(current+(e.key==='ArrowLeft'?-1:1))
 }
}
let startX
large.ontouchstart=e=>{startX=e.touches[0].clientX}
large.ontouchend=e=>{
 const dx=e.changedTouches[0].clientX-startX
 if(Math.abs(dx)>60)showShot(current-Math.sign(dx),activeShots)
}
document.querySelectorAll('#projects article,#teams article,#others article').forEach(row=>{
 const name=row.querySelector('h3').textContent
 if(!Object.hasOwn(shots,name))return
 const src='shots/'+shots[name]+'.jpg'
 const index=previews.push({name,src})-1
 const button=document.createElement('button')
 button.className='shot'
 button.setAttribute('aria-label',tr('Enlarge screenshot of ','Ampliar captura de ')+name)
 button.innerHTML=`<img src="${src}" width="1360" height="820" loading="lazy" alt=""><span aria-hidden="true">⤢</span>`
 button.setAttribute('aria-haspopup','dialog')
 button.onclick=()=>showShot(index)
 if(row.closest('#projects'))row.prepend(button)
 else if(row.closest('#others')){
  const title=row.querySelector('h3')
  const cover=document.createElement('div')
  title.replaceWith(cover)
  cover.append(title,button)
 }else row.firstElementChild.append(button)
})

const featuredPreviews=[...document.querySelectorAll('.rastro-previews a')]
const featuredShots=featuredPreviews.map(link=>({name:link.textContent.trim(),src:link.href}))
featuredPreviews.forEach((link,index)=>{
 link.setAttribute('aria-haspopup','dialog')
 link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  event.preventDefault()
  showShot(index,featuredShots)
 })
})

const portrait = document.querySelector('.portrait')
portrait.addEventListener('click', () => {
  const selected = portrait.getAttribute('aria-pressed') === 'true'
  portrait.setAttribute('aria-pressed', String(!selected))
})
portrait.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') portrait.setAttribute('aria-pressed', 'false')
})


