import { animate, stagger } from 'animejs'
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
if(!reduced.matches){
  animate('.intro > *',{opacity:[0,1],x:[-22,0],delay:stagger(65),duration:470,ease:'outCubic'})
}
// Measure the untransformed section edges. The page turns from left to right
// like a manga volume. Only the top of a long chapter needs a paper overlay.
const chapters = [...document.querySelectorAll('main > section:not(.hero), main > footer')]
const pages = chapters.map(section => {
  const sheet = document.createElement('div')
  sheet.className = 'paper-turn'
  sheet.setAttribute('aria-hidden', 'true')
  sheet.innerHTML = '<div class="paper-shadow"></div><div class="paper-leaf"><div class="paper-back"></div></div>'
  section.append(sheet)
  return {section, sheet, previous: -1}
})

let pendingFrame = 0
function updatePages(){
  pendingFrame = 0
  const height = document.documentElement.clientHeight
  const remaining = document.documentElement.scrollHeight - window.scrollY - height
  const edges = pages.map(({section}) => section.getBoundingClientRect().top)
  pages.forEach(({section,sheet,previous},index)=>{
    const distance = height - edges[index]
    const range = Math.max(1, Math.min(height * .38, distance + remaining))
    const progress = reduced.matches || section.matches(':focus-within')
      ? 1 : Math.min(1,Math.max(0,distance/range))
    if(previous === progress)return
    pages[index].previous = progress
    sheet.hidden = progress === 1 || progress === 0
    if(sheet.hidden)return
    const lift = Math.sin(progress * Math.PI)
    sheet.style.setProperty('--angle', progress*-90+'deg')
    sheet.style.setProperty('--curl', lift*4+'deg')
    sheet.style.setProperty('--shade', lift*.34)
    sheet.style.setProperty('--fade', Math.min(1,(1-progress)*3))
  })
}
function requestPageUpdate(){
  if(!pendingFrame)pendingFrame=requestAnimationFrame(updatePages)
}
window.addEventListener('scroll',requestPageUpdate,{passive:true})
window.addEventListener('resize',requestPageUpdate)
document.addEventListener('focusin',requestPageUpdate)
document.addEventListener('focusout',requestPageUpdate)
reduced.addEventListener('change',requestPageUpdate)
new ResizeObserver(requestPageUpdate).observe(document.querySelector('main'))
updatePages()

