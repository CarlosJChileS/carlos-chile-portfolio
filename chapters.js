const inspirations = [
  'Monster', 'Serial Experiments Lain', 'Sound! Euphonium', 'Weathering With You',
  'Assassination Classroom', 'Psycho-Pass', 'Spice and Wolf', 'Perfect Blue',
  'Cells at Work!', 'The Apothecary Diaries', 'Planetes', 'Mushishi',
  'Little Witch Academia', 'Bakuman', 'Ghost in the Shell'
]
function coverArt(index){
  const x = (index % 4) * 100 / 3
  const y = Math.floor(index / 4) * 100 / 3
  return `<span class="ink-art" aria-hidden="true" style="background-position:${x}% ${y}%"></span>`
}
function mountCover(element,index,images){
  element.classList.add('flip-zone')
  element.innerHTML=`<span class="book-depth"><span class="book-rotation">
    <span class="book-face">${coverArt(index)}</span>
  </span></span>`
  if(images.length){
    const back=document.createElement('img')
    back.className='book-back'
    back.alt=''
    back.loading='lazy'
    back.addEventListener('load',()=>element.classList.add('has-photo'),{once:true})
    back.src=images[0].src
    element.querySelector('.book-rotation').append(back)
  }
  element.addEventListener('pointermove',event=>{
    if(event.pointerType!=='mouse'||reduced.matches)return
    const rect=element.getBoundingClientRect()
    const x=(event.clientX-rect.left)/rect.width
    const y=(event.clientY-rect.top)/rect.height
    element.style.setProperty('--lean',((x-.5)*15)+'deg')
    element.style.setProperty('--pitch',((.5-y)*13)+'deg')
  })
  element.addEventListener('pointerleave',()=>{
    element.style.removeProperty('--lean')
    element.style.removeProperty('--pitch')
  })
}
const chapterRows = [...document.querySelectorAll('#projects article,#teams article,#others article')]
const chapterIds = ['rastroseguro','brecha','exposia','alertaviva','ilia','mcp','yapa','watchhub','mediciana','aristoteles','siap','ambiental','learnpro','taskmate','ai-or-real']
const extraPanels = {
  rastroseguro: [['detail0','Review roles','Perfiles de revisión']],
  brecha: [['detail1','Historical trends','Tendencias históricas'],['extra1','Urban and rural connectivity','Conectividad urbana y rural']],
  alertaviva: [['detail3','Flood alerts map','Mapa de alertas']],
  yapa: [['extra6','Specialized agents','Agentes especializados'],['detail6','Demo budget','Presupuesto de demostración']],
  watchhub: [['extra7','Devices and plans','Dispositivos y planes']],
  aristoteles: [['extra9','Evidence sources','Fuentes de evidencia'],['detail9','Document chat','Chat con documentos']]
}
const stories = [
 ['React · TypeScript · FastAPI · Playwright','People needed a way to record expenses by voice when typing was inconvenient.','Registrar gastos por voz facilita el uso del asistente cuando escribir resulta incómodo.'],
 ['TypeScript · OMDb · Stripe','Viewers needed to resume playback and manage subscriptions in the same service.','Los espectadores necesitaban retomar la reproducción y gestionar sus suscripciones.'],
 ['TypeScript · LLM','The team needed to distinguish levels of urgency and measure model usage.','El equipo necesitaba distinguir niveles de urgencia y medir el consumo del modelo.'],
 ['Python · Supabase','People needed to return to earlier conversations about their documents.','Los usuarios necesitaban retomar conversaciones sobre sus documentos.'],
 ['JavaScript · Tampermonkey','The same forms appeared in different frames, making repetitive data entry difficult.','Los formularios se distribuían en varios marcos, lo que dificultaba la captura repetitiva de datos.'],
 ['Vue · JavaScript','The dashboard needed a maintainable sign-in flow and separate interface modules.','El panel necesitaba un flujo de acceso fácil de mantener y módulos de interfaz independientes.'],
 ['React · TypeScript · Supabase · Stripe','Students and administrators needed a shared platform for courses and subscriptions.','Estudiantes y administradores necesitaban gestionar cursos y suscripciones desde la misma plataforma.','I corrected SQL errors and issues flagged by Sonar in the course platform.','Corregí errores de SQL y problemas detectados por Sonar en la plataforma de cursos.'],
 ['Node.js · Express · PostgreSQL · Docker · Azure','The task manager needed consistent development and deployment environments.','El gestor de tareas necesitaba entornos de desarrollo y despliegue consistentes.','I packaged the services with Docker, improved the database schema and added error logging.','Empaqueté los servicios con Docker, mejoré el esquema de datos y añadí registros de errores.'],
 ['Python · OpenCV · MediaPipe','A multiplayer image quiz needed to handle ties fairly.','El concurso de imágenes necesitaba resolver empates entre varios participantes.','I updated the image set and changed the results screen to support multiple winners.','Actualicé las imágenes y adapté la pantalla de resultados para admitir varios ganadores.']
]
const reader=document.createElement('dialog')
reader.className='reader'
reader.setAttribute('aria-labelledby','chapter-title')
document.body.append(reader)
const number=n=>String(n+1).padStart(2,'0')
const chapterWord=tr('Chapter','Capítulo')
const readingOrder=['rastroseguro','brecha','ilia','mcp','alertaviva','exposia','yapa','mediciana','aristoteles','watchhub','siap','ambiental','learnpro','taskmate','ai-or-real']
const chapters=readingOrder.map((key,position)=>{
  const index=chapterIds.indexOf(key)
  const row=chapterRows[index]
  row.parentElement.append(row)
  const name=row.querySelector('h3').textContent
  const id=chapterIds[index]
  const study=caseStudies[index]?.[es?'es':'en']
  const story=stories[index-projects.length]
  const tech=projects[index]?.[2] ?? story[0]
  const challenge=study?.[0] ?? tr(story[1],story[2])
  const contribution=study?.[1] ?? (story[3]?tr(story[3],story[4]):row.querySelector('p').textContent)
  const links=[...row.querySelectorAll('a')].map(link=>link.outerHTML).join(' ')
  const images=previews.filter(item=>item.name===name)
  if(id==='rastroseguro'){
    images.push(
      {src:'shots/rastro-historial.webp',name:name+' · '+tr('Assistant history (demo)','Historial del asistente (demo)')},
      {src:'shots/rastro-informe.webp',name:name+' · '+tr('PDF report (demo)','Informe PDF (demo)')}
    )
  }
  for(const [file,en,sp] of extraPanels[id]||[]){
    images.push({src:'shots/'+file+'.jpg',name:name+' · '+tr(en,sp)})
  }
  const anchor=document.createElement('a')
  anchor.className='read-link'
  anchor.href='#chapter-'+id
  anchor.textContent=tr('Read chapter','Leer capítulo')+' '+number(position)+' →'
  anchor.setAttribute('aria-label',anchor.textContent+' · '+name)
  const actions=row.querySelector('.links')||row.lastElementChild
  if(actions.matches('a')){
    const box=document.createElement('div')
    box.className='links'
    actions.replaceWith(box)
    box.append(actions,anchor)
  }else actions.prepend(anchor)
  const cover=document.createElement('a')
  cover.className='chapter-cover'
  cover.href=anchor.href
  cover.setAttribute('aria-label',tr('Open ','Abrir ')+name)
  mountCover(cover,index,images)
  const preview=row.querySelector('.shot')
  if(preview)preview.replaceWith(cover)
  else if(row.closest('#projects'))row.prepend(cover)
  else {
    const title=row.querySelector('h3')
    const group=title.closest('div')===row.parentElement?document.createElement('div'):title.parentElement
    if(group!==title.parentElement){
      title.replaceWith(group)
      group.append(title)
    }
    group.append(cover)
  }
  return {architecture:study?.[2],art:index,id,name,challenge,contribution,tech,images,links,anchor,row}
})
let opened=-1
let originHash=''
function closeChapter(){
  if(opened<0)return
  const previous=chapters[opened]
  opened=-1
  reader.close()
  history.replaceState(null,'',location.pathname+location.search+(originHash||'#work'))
  if(readerOrigin){
    readerOrigin.focus({preventScroll:true})
    readerOrigin=null
    return
  }
  previous.anchor.focus({preventScroll:true})
  if(previous.row.getBoundingClientRect().top>innerHeight||previous.row.getBoundingClientRect().bottom<0)
    previous.row.scrollIntoView({block:'center',behavior:'instant'})
}
let leaf=0
let readerOrigin
document.querySelectorAll('.arsenal a').forEach(link=>{
  link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
    event.preventDefault()
    readerOrigin=link
    navigateChapter(chapters.findIndex(c=>link.hash==='#chapter-'+c.id))
  })
})
function turnPage(step){
  const pages=reader.querySelectorAll('.leaf')
  const target=leaf+step
  if(target<0){
    if(opened>0)navigateChapter(opened-1,true)
    return
  }
  if(target>=pages.length)return navigateChapter(opened+1)
  showPage(target,step)
}
function showPage(index,direction){
  const pages=reader.querySelectorAll('.leaf')
  leaf=index
  pages.forEach((el,i)=>el.hidden=i!==leaf)
  const current=pages[leaf]
  const spread=reader.querySelector('.spread')
  spread.scrollTop=0
  const first=leaf===0,last=leaf===pages.length-1
  const prev=reader.querySelector('.previous')
  prev.disabled=first&&opened===0
  prev.textContent='← '+(first&&opened?tr('Chapter','Capítulo'):tr('Back','Atrás'))
  reader.querySelector('.next').textContent=(last?(opened===chapters.length-1?tr('Finish','Fin'):tr('Chapter','Capítulo')):tr('Next','Siguiente'))+' →'
  reader.querySelector('output').textContent=tr('Page ','Pág. ')+(leaf+1)+' / '+pages.length
  reader.style.setProperty('--progress',100*(leaf+1)/pages.length+'%')
  if(!reduced.matches){
    current.getAnimations().forEach(a=>a.cancel())
    current.style.transformOrigin=direction>0?'left center':'right center'
    current.animate([{transform:'perspective(1600px) rotateY('+direction*72+'deg)',opacity:.28,filter:'brightness(.58)'},{transform:'perspective(1600px) rotateY(0deg)',opacity:1,filter:'brightness(1)'}],{duration:470,easing:'cubic-bezier(.2,.7,.2,1)'})
  }
}
function renderChapter(index,fromEnd=false){
  const chapter=chapters[index]
  opened=index
  const {name,challenge,contribution,tech,images,links}=chapter
  const professional=document.documentElement.dataset.view==='recruit'
  reader.classList.toggle('professional-case',professional)
  if(professional){
    reader.innerHTML=`
      <div class="reader-bar">
        <strong>${tr('Project case study','Caso de proyecto')}</strong>
        <button class="close-book">${tr('Close','Cerrar')} ×</button>
      </div>
      <div class="spread"><div class="case-body">
        <h2 id="chapter-title">${name}</h2>
        <div class="case-story">
          <div><h3>${tr('Challenge','El reto')}</h3><p>${challenge}</p></div>
          <div><h3>${tr('My contribution','Mi aporte')}</h3><p>${contribution}</p></div>
        </div>
        <h3>${tr('Technologies','Tecnologías')}</h3>
        <div class="stack">${tech.split(' · ').map(t=>`<span>${t}</span>`).join('')}</div>
        ${chapter.architecture?`<h3>${tr('Architecture','Arquitectura')}</h3><p>${chapter.architecture}</p>`:''}
        <h3>${tr('Project links','Enlaces del proyecto')}</h3>
        <div class="sources">${links}</div>
        <h3>${tr('Screenshots','Capturas')}</h3>
        <div class="case-gallery">${images.map((img,i)=>`
          <button class="frame" aria-label="${tr('Enlarge','Ampliar')} · ${img.name}">
            <img src="${img.src}" alt="" loading="lazy">
            <span>${i?img.name.split(' · ').pop():tr('Overview','Vista general')} ⤢</span>
          </button>`).join('')}</div>
      </div></div>`
    reader.querySelector('.close-book').onclick=closeChapter
    reader.querySelectorAll('.frame').forEach((button,i)=>button.onclick=()=>showShot(i,images))
    if(!reader.open)reader.showModal()
    reader.querySelector('.close-book').focus({preventScroll:true})
    return
  }
  reader.innerHTML=`
    <div class="reader-bar">
      <strong>${chapterWord} ${number(index)} · ${name}</strong>
      <button class="close-book">${tr('Close','Cerrar')} ×</button>
    </div>
    <div class="spread">
      <div class="leaf">
        <div class="frontispiece">
          <button class="chapter-toggle" aria-pressed="false" aria-label="${tr('Show screenshot','Mostrar captura')} · ${name}"></button>
          <div><h2 id="chapter-title">${name}</h2>
          <p>${tr('Cover inspired by','Portada inspirada en')} <em>${inspirations[chapter.art]}</em></p></div>
        </div>
        <div class="story"><h3>${tr('Challenge','El reto')}</h3><p>${challenge}</p></div>
      </div>
      ${images.map((img,i)=>`<div class="leaf">
        <h3>${i?img.name.split(' · ').pop():tr('Overview','Vista general')}</h3>
        <button class="frame" aria-label="${tr('Enlarge','Ampliar')} · ${img.name}"><img src="${img.src}" alt="${img.name}"><span>${tr('Enlarge','Ampliar')} ⤢</span></button>
      </div>`).join('')}
      <div class="leaf">
        <div class="story contribution"><h2>${tr('My contribution','Mi aporte')}</h2><p>${contribution}</p></div>
        <h3>${tr('Technologies','Tecnologías')}</h3>
        <div class="stack">${tech.split(' · ').map(t=>`<span>${t}</span>`).join('')}</div>
        ${chapter.architecture?'<h3>'+tr('Architecture','Arquitectura')+'</h3><p>'+chapter.architecture+'</p>':''}
        <div class="sources">${links}</div>
      </div>
    </div>
    <div class="reader-nav"><button class="previous"></button><output aria-live="polite"></output><button class="next"></button></div>`
  const toggle=reader.querySelector('.chapter-toggle')
  mountCover(toggle,chapter.art,images)
  toggle.onclick=()=>toggle.setAttribute('aria-pressed',String(toggle.getAttribute('aria-pressed')!=='true'))
  reader.querySelector('.close-book').onclick=closeChapter
  reader.querySelector('.previous').onclick=()=>turnPage(-1)
  reader.querySelector('.next').onclick=()=>turnPage(1)
  reader.querySelectorAll('.frame').forEach((button,i)=>button.onclick=()=>showShot(i,images))
  if(!reader.open)reader.showModal()
  showPage(fromEnd?images.length+1:0,fromEnd?-1:1)
  reader.querySelector('.close-book').focus({preventScroll:true})
}
function navigateChapter(i,fromEnd=false){
  if(i<0)return
  if(i>=chapters.length)return closeChapter()
  history.replaceState(null,'','#chapter-'+chapters[i].id)
  renderChapter(i,fromEnd)
}
reader.oncancel=e=>{e.preventDefault();closeChapter()}
reader.onkeydown=e=>{
  if(reader.classList.contains('professional-case'))return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    turnPage(e.key==='ArrowLeft'?-1:1)
  }
}
function syncChapter(){
  const index=chapters.findIndex(c=>location.hash==='#chapter-'+c.id)
  if(index>=0)renderChapter(index)
  else{
    if(viewer.open)viewer.close()
    reader.close()
    opened=-1
    originHash=location.hash
  }
}
window.addEventListener('hashchange',syncChapter)
syncChapter()

// Keep vertical reading, edge navigation and multi-touch zoom native.
let gesture
reader.addEventListener('touchstart', event => {
  gesture = null
  if(event.touches.length !== 1 || viewer.open || reader.classList.contains('professional-case'))return
  const {clientX:x,clientY:y}=event.touches[0]
  if(x < 22 || x > innerWidth-22)return
  gesture={x,y}
},{passive:true})
reader.addEventListener('touchmove',event=>{
  if(!gesture)return
  const point=event.touches[0]
  const vertical=Math.abs(point.clientY-gesture.y)
  if(event.touches.length>1 || (vertical>12 && vertical>Math.abs(point.clientX-gesture.x)))gesture=null
},{passive:true})
reader.addEventListener('touchcancel',()=>{gesture=null})
reader.addEventListener('touchend',event=>{
  if(!gesture || !reader.open)return
  const point=event.changedTouches[0]
  const dx=point.clientX-gesture.x
  const dy=point.clientY-gesture.y
  gesture=null
  if(Math.abs(dx)<Math.min(85,reader.clientWidth*.18) || Math.abs(dx)<1.8*Math.abs(dy))return
  turnPage(dx<0?1:-1)
},{passive:true})

function buildLibrary(){
  const library=document.createElement('div')
  library.className='library'
  library.innerHTML=`<div class="shelf"></div>
    <div class="sample"><div><small></small><h3></h3><p></p><a></a></div>
    <button type="button"><img alt=""><span>${tr('Enlarge','Ampliar')} ⤢</span></button></div>`
  document.querySelector('#projects').before(library)
  const shelf=library.querySelector('.shelf')
  const sample=library.querySelector('.sample')
  let selected=-1
  function pick(i){
    if(selected===i)return
    selected=i
    const {name,images,id,tech}=chapters[i]
    Array.from(shelf.querySelectorAll("button")).forEach((book,j)=>book.setAttribute('aria-pressed',i===j))
    sample.querySelector('small').textContent=chapterWord+' '+number(i)+' / '+chapters.length
    sample.querySelector('h3').textContent=name
    sample.querySelector('p').textContent=tech
    const link=sample.querySelector('a')
    link.href='#chapter-'+id
    link.textContent=tr('Read chapter','Leer capítulo')+' →'
    const btn=sample.querySelector('button')
    btn.hidden=!images.length
    if(images.length){
      const img=btn.querySelector('img')
      img.alt=name
      img.src=images[0].src
      btn.onclick=()=>showShot(0,images)
      if(!reduced.matches)img.animate([{transform:'perspective(800px) rotateY(-16deg) scale(.91)'},{transform:'none'}],{duration:350})
    }
  }
  chapters.forEach(({name},i)=>{
    const b=document.createElement('button')
    b.type='button'
    b.title=name
    b.style.setProperty('--offset',i*100/14+'%')
    b.setAttribute('aria-label',name)
    b.style.setProperty('--binding',['#762b37','#273949','#345048','#392f41','#61422f'][i%5])
    b.innerHTML=`<span class="volume"><span class="spine"><b>${number(i)}</b><span>${name}</span></span><span class="jacket">${coverArt(chapters[i].art)}<b>${name}</b></span></span>`
    b.onpointerenter=e=>{if(e.pointerType==='mouse')pick(i)}
    b.onfocus=()=>pick(i)
    b.onclick=()=>{
      pick(i)
      if(shelf.scrollWidth>shelf.clientWidth){
        const left=b.getBoundingClientRect().left-shelf.getBoundingClientRect().left
        shelf.scrollBy({left:left-(shelf.clientWidth-155)/2,behavior:reduced.matches?'instant':'smooth'})
      }
    }
    b.setAttribute('aria-haspopup','dialog')
    b.addEventListener('click',()=>{
      readerOrigin=b
      navigateChapter(i)
    })
    shelf.append(b)
  })
  const hint=document.createElement('div')
  hint.className='shelf-help'
  hint.textContent=tr('Click or tap a book to read. Swipe or use the arrows to turn pages.','Haz clic o toca un libro para leer. Desliza o usa las flechas para pasar página.')
  shelf.after(hint)
  pick(0)
}
buildLibrary()



const emblems=document.querySelectorAll('.emblems button')
for(const emblem of emblems){
  emblem.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduced.matches)return
    const rect=emblem.getBoundingClientRect()
    emblem.style.setProperty('--tilt-x',(0.5-(e.clientY-rect.top)/rect.height)*32+'deg')
    emblem.style.setProperty('--tilt-y',((e.clientX-rect.left)/rect.width-0.5)*38+'deg')
  })
  emblem.addEventListener('pointerleave',()=>{
    emblem.style.removeProperty('--tilt-x')
    emblem.style.removeProperty('--tilt-y')
  })
  emblem.onclick=()=>{
    const active=emblem.getAttribute('aria-pressed')==='true'
    emblems.forEach(el=>el.setAttribute('aria-pressed',String(el===emblem&&!active)))
  }
}
