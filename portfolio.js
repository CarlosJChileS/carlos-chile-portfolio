const headings=tr(['Challenge','My contribution','Implementation'],['Reto','Mi aporte','Implementación'])
document.querySelectorAll('#projects article').forEach((row,i)=>{
 const panel=document.createElement('details')
 panel.name='case'
 const label=document.createElement('summary')
 label.textContent=tr('Case study','Caso de estudio')
 panel.append(label)
 const info=document.createElement('dl')
 caseStudies[i][es?'es':'en'].forEach((value,j)=>{
  const title=document.createElement('dt'),body=document.createElement('dd')
  title.textContent=headings[j]
  body.textContent=value
  info.append(title,body)
 })
 panel.append(info)
 row.append(panel)
})
const pdf=document.createElement('a')
pdf.href=tr('Carlos-Chile-en.pdf','Carlos-Chile-es.pdf')
pdf.download=''
pdf.textContent=tr('Download résumé ↓','Descargar CV ↓')
document.querySelector('#contact h2').after(pdf)
lang.onclick=()=>{const u=new URL(location.href);u.searchParams.set('lang',es?'en':'es');location.href=u}

const previews = []
const shots = {
 RastroSeguro:0, 'Brecha Tecnológica en el Ecuador':1, 'ExposIA Clean':2,
 AlertaViva:3, ILIA:4, Yapa:6, WatchHub:7, 'Aristóteles':9,
 TaskMate:13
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
function showShot(n){
 current=(n+previews.length)%previews.length
 const {name,src}=previews[current]
 large.src=src
 viewer.querySelector('.shot-original').href=src
 large.alt=name
 viewer.querySelector('strong').textContent=name
 viewer.querySelector('span').textContent=`${current+1} / ${previews.length}`
 if(!viewer.open)viewer.showModal()
 if(!reduced.matches)large.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:230})
}
closeShot.onclick=()=>viewer.close()
prevShot.onclick=()=>showShot(current-1)
nextShot.onclick=()=>showShot(current+1)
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
 if(Math.abs(dx)>60)showShot(current-Math.sign(dx))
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
 else row.firstElementChild.append(button)
})
const observer=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  observer.unobserve(target)
  if(!reduced.matches)target.animate([{opacity:.2,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.7,.25,1)'})
 }
},{threshold:.04})
document.querySelectorAll('section:not(.hero) h2, article, footer').forEach(el=>observer.observe(el))
