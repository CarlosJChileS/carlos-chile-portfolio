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
const chapters=chapterRows.map((row,index)=>{
  const name=row.querySelector('h3').textContent
  const id=chapterIds[index]
  const study=caseStudies[index]?.[es?'es':'en']
  const story=stories[index-projects.length]
  const tech=projects[index]?.[2] ?? story[0]
  const challenge=study?.[0] ?? tr(story[1],story[2])
  const contribution=study?.[1] ?? (story[3]?tr(story[3],story[4]):row.querySelector('p').textContent)
  const links=[...row.querySelectorAll('a')].map(link=>link.outerHTML).join(' ')
  const images=previews.filter(item=>item.name===name)
  for(const [file,en,sp] of extraPanels[id]||[]){
    images.push({src:'shots/'+file+'.jpg',name:name+' · '+tr(en,sp)})
  }
  const anchor=document.createElement('a')
  anchor.className='read-link'
  anchor.href='#chapter-'+id
  anchor.textContent=tr('Read chapter','Leer capítulo')+' '+number(index)+' →'
  anchor.setAttribute('aria-label',anchor.textContent+' · '+name)
  const actions=row.querySelector('.links')||row.lastElementChild
  if(actions.matches('a')){
    const box=document.createElement('div')
    box.className='links'
    actions.replaceWith(box)
    box.append(actions,anchor)
  }else actions.prepend(anchor)
  return {id,name,challenge,contribution,tech,images,links,anchor,row}
})
let opened=-1
let originHash=''
function closeChapter(){
  if(opened<0)return
  const previous=chapters[opened]
  opened=-1
  reader.close()
  history.replaceState(null,'',location.pathname+location.search+(originHash||'#work'))
  previous.anchor.focus({preventScroll:true})
  if(previous.row.getBoundingClientRect().top>innerHeight||previous.row.getBoundingClientRect().bottom<0)
    previous.row.scrollIntoView({block:'center',behavior:'instant'})
}
function renderChapter(index){
  const chapter=chapters[index]
  const direction=index<opened?-1:1
  opened=index
  const {name,challenge,contribution,tech,images,links}=chapter
  reader.innerHTML=`
    <div class="reader-bar">
      <strong>${chapterWord} ${number(index)} / ${chapters.length}</strong>
      <button class="close-book">${tr('Close','Cerrar')} ×</button>
    </div>
    <div class="spread">
      <h2 id="chapter-title">${name}</h2>
      <div class="frames">
        ${images.map((img,i)=>`<button class="frame" aria-label="${tr('Enlarge','Ampliar')} · ${img.name}"><img src="${img.src}" alt="${img.name}"><span>${i?img.name.split(' · ').pop():tr('Overview','Vista general')} ⤢</span></button>`).join('')}
        <div class="story"><h3>${tr('Challenge','El reto')}</h3><p>${challenge}</p></div>
        <div class="story contribution"><h3>${tr('My contribution','Mi aporte')}</h3><p>${contribution}</p></div>
      </div>
      <h3>${tr('Technologies','Tecnologías')}</h3>
      <div class="stack">${tech.split(' · ').map(t=>`<span>${t}</span>`).join('')}</div>
      <div class="sources">${links}</div>
    </div>
    <div class="reader-nav"><button class="previous" ${index===0?'disabled':''}>← ${tr('Previous','Anterior')}</button>
    <button class="next">${index===chapters.length-1?tr('Finish','Terminar'):tr('Next','Siguiente')+' →'}</button></div>`
  reader.querySelector('.close-book').onclick=closeChapter
  reader.querySelector('.previous').onclick=()=>navigateChapter(index-1)
  reader.querySelector('.next').onclick=()=>navigateChapter(index+1)
  reader.querySelectorAll('.frame').forEach((button,i)=>button.onclick=()=>showShot(i,images))
  if(!reader.open)reader.showModal()
  reader.scrollTop=0
  reader.querySelector('.close-book').focus({preventScroll:true})
  if(!reduced.matches){
    const page=reader.querySelector('.spread')
    page.animate([{transform:'perspective(1300px) rotateY('+direction*55+'deg)',opacity:.25,transformOrigin:direction>0?'right':'left'},{transform:'none',opacity:1}],{duration:510,easing:'cubic-bezier(.2,.7,.2,1)'})
  }
}
function navigateChapter(i){
  if(i<0)return
  if(i>=chapters.length)return closeChapter()
  history.replaceState(null,'','#chapter-'+chapters[i].id)
  renderChapter(i)
}
reader.oncancel=e=>{e.preventDefault();closeChapter()}
reader.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    navigateChapter(opened+(e.key==='ArrowLeft'?-1:1))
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
