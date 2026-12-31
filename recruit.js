;(()=>{
 const root=document.documentElement
 const params=new URLSearchParams(location.search)
 const controls=document.querySelector('.header-controls')
 const mode=document.createElement('button')
 mode.id='view-mode'
 mode.type='button'
 const sound=document.createElement('button')
 sound.id='sound'
 sound.type='button'
 sound.setAttribute('aria-pressed','false')
 sound.textContent=tr('Sound','Sonido')
 controls.prepend(mode,sound)
 const actions=document.querySelector('.hero .actions')
 const pdf='Carlos-Chile-'+tr('en','es')+'.pdf'
 actions.insertAdjacentHTML('beforeend',`<a id="direct-contact" href="mailto:carloschilesilva@gmail.com">${tr('Contact me','Contactar')} ↗</a><a class="quick-pdf" href="${pdf}" download>${tr('Download résumé (PDF)','Descargar CV (PDF)')} ↓</a>`)
 for(const chapter of chapters){
   const details=document.createElement('details')
   details.className='project-case'
   const summary=document.createElement('summary')
   summary.textContent=tr('Project details','Detalles del proyecto')
   const facts=document.createElement('dl')
   const fields=[
     [tr('Context','Contexto'),chapter.challenge],
     [tr('My contribution','Mi aporte'),chapter.contribution],
     [tr('Technologies','Tecnologías'),chapter.tech],
     [tr('Architecture','Arquitectura'),chapter.architecture]
   ]
   for(const [label,value] of fields){
     if(!value)continue
     const term=document.createElement('dt')
     const description=document.createElement('dd')
     term.textContent=label
     description.textContent=value
     facts.append(term,description)
   }
   details.append(summary,facts)
   chapter.row.querySelector('.links').before(details)
 }
 const featuredCase=document.querySelector('.rastro-actions a')
 featuredCase.addEventListener('click',event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
   event.preventDefault()
   readerOrigin=featuredCase
   navigateChapter(chapters.findIndex(chapter=>chapter.id==='rastroseguro'))
 })
 const navigation=document.querySelector('header nav')
 navigation.id='nav'
 navigation.setAttribute('aria-label',tr('Main navigation','Navegación principal'))
 const menu=document.createElement('button')
 menu.id='menu'
 menu.type='button'
 menu.textContent=tr('Menu','Menú')
 menu.setAttribute('aria-controls','nav')
 menu.setAttribute('aria-expanded','false')
 document.querySelector('.brand').after(menu)
 const expand=on=>{
   menu.setAttribute('aria-expanded',String(on))
   document.querySelector('header').classList.toggle('expanded',on)
 }
 menu.onclick=()=>expand(menu.getAttribute('aria-expanded')!=='true')
 navigation.addEventListener('click',event=>{
   const link=event.target.closest('a[href^="#"]')
   if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
   expand(false)
   const target=document.getElementById(link.hash.slice(1))
   if(target){
     event.preventDefault()
     if(location.hash!==link.hash)history.pushState(null,'',link.hash)
     originHash=link.hash
     const heading=target.querySelector('h2')||target
     heading.tabIndex=-1
     heading.focus({preventScroll:true})
     target.scrollIntoView()
   }
 })
 document.addEventListener('keydown',e=>{
   if(!e.defaultPrevented&&e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){expand(false);menu.focus()}
 })
 let loaded=false,near=false
 function library(){
   if(loaded||!near||root.dataset.view==='recruit')return
   loaded=true
   const script=document.createElement('script')
   script.src='library.js'
   document.body.append(script)
 }
 const observe=new IntersectionObserver(([entry])=>{
   near=entry.isIntersecting
   library()
 },{rootMargin:'550px'})
 observe.observe(document.querySelector('#work'))
 let motionLoaded=false
 function apply(view){
   const quick=view!=='manga'
   root.dataset.view=quick?'recruit':'manga'
   if(!quick&&!motionLoaded){
     motionLoaded=true
     const motion=document.createElement('script')
     motion.src='motion.js'
     document.body.append(motion)
   }
   mode.textContent=quick?tr('Manga view','Vista manga'):tr('Recruiter view','Vista reclutador')
   document.querySelector('#cv').href='resume.html?lang='+tr('en','es')+'&view='+root.dataset.view
   chapters.forEach(({anchor,name},index)=>{
     anchor.textContent=(quick?tr('Full case study','Caso completo'):chapterWord+' '+number(index))+' →'
     anchor.setAttribute('aria-label',anchor.textContent+' · '+name)
   })
   library()
 }
 apply(params.get('view'))
 mode.onclick=()=>{
   apply(root.dataset.view==='recruit'?'manga':'recruit')
   const u=new URL(location.href)
   u.searchParams.set('view',root.dataset.view)
   history.replaceState(null,'',u)
 }
 const hero=document.querySelector('.hero')
 const breeze=document.createElement('div')
 breeze.className='breeze'
 breeze.setAttribute('aria-hidden','true')
 for(let i=0;i<13;i++){
   const petal=document.createElement('i')
   petal.style.cssText='top:'+((i*37)%84)+'%;animation-delay:-'+i*2.37+'s;animation-duration:'+(7+i%6)+'s'
   breeze.append(petal)
 }
 hero.append(breeze)
 new IntersectionObserver(([e])=>breeze.hidden=!e.isIntersecting).observe(hero)
 let audio
 function rustle(){
   if(!audio||sound.getAttribute('aria-pressed')!=='true'||root.dataset.view==='recruit')return
   const buffer=audio.createBuffer(1,Math.floor(audio.sampleRate*.26),audio.sampleRate)
   const data=buffer.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/data.length)**2
   const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
   source.buffer=buffer
   filter.type='bandpass'
   filter.frequency.setValueAtTime(2700,audio.currentTime)
   filter.frequency.exponentialRampToValueAtTime(600,audio.currentTime+.26)
   gain.gain.value=.085
   source.connect(filter).connect(gain).connect(audio.destination)
   source.start()
 }
 sound.onclick=()=>{
   audio??=new AudioContext()
   audio.resume()
   sound.setAttribute('aria-pressed',String(sound.getAttribute('aria-pressed')!=='true'))
   rustle()
 }
 new MutationObserver(rustle).observe(reader,{childList:true,subtree:true})
 if(es){
   const title='Carlos Chile | Desarrollador de IA aplicada y full-stack en Ecuador'
   const description='Portafolio de Carlos Chile, desarrollador en Manta, Ecuador. Conoce su trabajo con Python, FastAPI, .NET y React en RastroSeguro, ExposIA y otros proyectos.'
   const url=document.querySelector('link[hreflang=es]').href
   document.title=title
   document.querySelector('link[rel="canonical"]').href=url
   document.querySelector('meta[name="description"]').content=description
   document.querySelector('meta[property="og:title"]').content=title
   document.querySelector('meta[property="og:description"]').content=description
   document.querySelector('meta[property="og:url"]').content=url
   document.querySelector('meta[property="og:locale"]').content='es_EC'
   document.querySelector('meta[property="og:locale:alternate"]').content='en_US'
   document.querySelector('.project-directory-link').href='proyectos/index.html'
 }
})()
