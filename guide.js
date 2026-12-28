;(()=>{
  if(typeof chapters==='undefined')return
  const t=tr
  const labels=[
    ['hello|hi|hola|perfil|quien es carlos|who is carlos|about carlos|presentacion|profile',t('Carlos studies Software Engineering at ULEAM and develops full-stack software with applied AI.','Carlos estudia Ingeniería de Software en la ULEAM y desarrolla aplicaciones full-stack con IA aplicada.'),'about'],
    ['trabajo remoto|remoto|remota|remote work|remote|disponible|disponibilidad|available|availability|remotamente|trabajar desde casa|hibrido|presencial|ubicacion|based|location',t('Carlos prefers remote work and also considers hybrid and on-site roles in Ecuador.','Carlos prefiere el trabajo remoto y también considera puestos híbridos o presenciales en Ecuador.'),'contact'],
    ['contacto|contactarlo|contactarme|email|correo|contratar|contact|hire|linkedin|reach|escribirle|entrevista|interview',t('Email Carlos at carloschilesilva@gmail.com or reach him through LinkedIn.','Escribe a Carlos a carloschilesilva@gmail.com o contáctalo por LinkedIn.'),'contact'],
    ['idiomas|ingles|english|languages|nivel de ingles|b1|language',t('Carlos reports B1 English proficiency.','Carlos indica que su nivel de inglés es B1.'),'contact'],
    ['estudios|carrera|universidad|uleam|educacion|education|degrees|certificados|certificaciones|cursos|training|certifications|estudia',t('Carlos studies Software Engineering at ULEAM. His training includes Google Cloud courses on AI agents and IBM training on data classification.','Carlos estudia Ingeniería de Software en la ULEAM. Su formación incluye cursos de Google Cloud sobre agentes de IA y de IBM sobre clasificación de datos.'),'education'],
    ['experiencia|trayectoria|experiencia laboral|history|experience|employment|empleos|crm|legal|wordpress|metaphone|blazor|aspnet|dotnet|csharp|practicas|internship',t('Carlos developed university applications and REST APIs with C#, ASP.NET Core and Blazor. He also built a CRM for a law firm with React, TypeScript, Supabase and PostgreSQL.','Carlos desarrolló aplicaciones universitarias y API REST con C#, ASP.NET Core y Blazor. También creó un CRM para un estudio jurídico con React, TypeScript, Supabase y PostgreSQL.'),'experience'],
    ['ia|ai|ai projects|artificial intelligence|inteligencia artificial|agentes|agents|llm|nlp|machine learning|ia aplicada|applied ai|proyectos ia',t('RastroSeguro supports fraud review. In ExposIA, Carlos integrated visual slide analysis and pronunciation feedback.','RastroSeguro ayuda a revisar posibles fraudes. En ExposIA, Carlos integró el análisis visual de diapositivas y comentarios sobre pronunciación.'),'exposia','rastroseguro'],
    ['stack|herramientas|tecnologias|technologies|skills|habilidades|frameworks|programming languages|frontend|backend|full stack',t('His stack includes Python, FastAPI, C#, ASP.NET Core, React and TypeScript. Explore his projects by technology.','Trabaja con Python, FastAPI, C#, ASP.NET Core, React y TypeScript. Puedes explorar sus proyectos por tecnología.'),'skills'],
    ['cv|curriculum|resume|hoja de vida|pdf cv',t('Download the English résumé for Carlos’s experience, education and selected projects.','Descarga el CV en español con su experiencia, formación y proyectos destacados.'),'pdf'],
    ['proyectos|projects|colaboraciones|equipo|team|portfolio|portafolio|github|repositorios|repos',t('Explore the project library. Each chapter covers the challenge, screenshots and Carlos’s contribution.','En la biblioteca encontrarás el reto, las capturas y la contribución de Carlos en cada capítulo.'),'work']
  ]
  const aliases={
    rastroseguro:'hackaton|hackathon|hackiathon|finalista|finalist|rastro seguro|viamatica|fraude|fraud|seguros',
    brecha:'brecha tecnologica|brecha|inec|tesis|thesis|digital divide',
    exposia:'diapositivas|oratoria|pronunciacion|pronunciation|slide analysis',
    mcp:'mcp|leyes|eculegaldev|model context protocol',
    alertaviva:'alerta viva|voluntarios|leaflet',
    'ai-or-real':'ai or real|opencv|mediapipe'
  }
  const view=id=>chapters.find(c=>c.id===id)
  for(const c of chapters){
    const terms=[c.name,c.id,aliases[c.id]].filter(Boolean).join('|')
    const award=c.id==='rastroseguro'?t('Finalist at Viamatica HackIAthon 2026. ','Finalista de Viamatica HackIAthon 2026. '):''
    labels.push([terms,award+c.name+' · '+c.tech+'\n“'+c.contribution+'”',c.id])
  }
  const technology=new Map()
  for(const c of chapters)for(const term of c.tech.split(' · ')){
    if(!technology.has(term))technology.set(term,[])
    technology.get(term).push(c)
  }
  for(const [tech,examples] of technology){
    if(['MCP','LLM','Leaflet'].includes(tech))continue
    labels.push([tech,t('Projects using ','Proyectos con ')+tech+' — '+examples.map(c=>c.name).join(', ')+'.',...examples.map(c=>c.id)])
  }

  // Local nearest-neighbour classifier over labelled Spanish and English examples.
  // Unknown tokens count against the confidence threshold. Never generate facts.
  const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/c#/g,'csharp').replace(/asp\.net/g,'aspnet').replace(/\.net/g,'dotnet')
    .replace(/[^a-z0-9]+/g,' ').trim()
  const omit=new Set('de el que con como trabajo trabajar en la a por para puede tiene laboral usado cuales cual sus su un una hay los las sobre ha hizo del carlos chile me is a he his her can you tell about did do does have has of to the for in with and what how where which work using use tell please'.split(' '))
  function terms(s){return [...new Set(clean(s).split(' ').filter(w=>w&&!omit.has(w)))]}
  const docs=labels.flatMap(entry=>entry[0].split('|').map(example=>({entry,tokens:terms(example)})))
  const frequency=new Map()
  for(const doc of docs)for(const w of doc.tokens)frequency.set(w,(frequency.get(w)||0)+1)
  const generic=new Set(["projects","proyectos","experience","experiencia","skills","habilidades","tecnologias","technologies"])
  const weight=w=>generic.has(w)?2:Math.log(1+docs.length/(frequency.get(w)||1))**2
  const length=words=>Math.sqrt(words.reduce((n,w)=>n+weight(w),0))
  const fallback=['',t('I cannot confirm that from this portfolio. Carlos can answer directly.','No puedo confirmar ese dato en el portafolio. Puedes preguntarle a Carlos directamente.'),'contact']
  function retrieve(q){
    let query=terms(q)
    if(query.some(w=>!generic.has(w)&&frequency.has(w)))query=query.filter(w=>!generic.has(w))
    if(!query.length||/\b(sueldo|salary|salario|salarial|compensation|pay|edad|age|telefono|phone|whatsapp|years|anos|direccion|rates|rate|tarifa|cobra|precio|address)\b/.test(clean(q)))return fallback
    let best=.35,result=fallback
    for(const {entry,tokens} of docs){
      const shared=tokens.filter(w=>query.includes(w))
      if(!shared.length)continue
      const score=length(shared)**2/(length(tokens)*length(query))
      if(score>best){best=score;result=entry}
    }
    return result
  }

  const title=t('Ask about Carlos','Pregunta por Carlos')
  const launcher=document.createElement('button')
  launcher.className='guide-open'
  launcher.setAttribute('aria-haspopup','dialog')
  launcher.setAttribute('aria-label',title)
  launcher.innerHTML='<img src="guide.svg" width="43" height="43" alt=""><span>'+title+'</span>'
  const box=document.createElement('dialog')
  box.className='guide-box'
  box.setAttribute('aria-labelledby','guide-title')
  const placeholder=t('Ask a question','Escribe tu pregunta')
  box.innerHTML=`<div class="guide-cap"><img src="guide.svg" alt=""><strong id="guide-title">${title}</strong><button aria-label="${t('Close','Cerrar')}">×</button></div>
  <div class="guide-log" role="log" aria-live="polite"></div>
  <div class="guide-topics"></div>
  <form class="guide-compose"><input type="text" maxlength="240" autocomplete="off" required placeholder="${placeholder}" aria-label="${placeholder}"><button>${t('Send','Enviar')}</button></form>
  <p class="guide-privacy">${t('Local search. Questions stay in this tab.','Búsqueda local. Tus preguntas se quedan en esta pestaña.')}</p>`
  document.body.append(launcher,box)
  const log=box.querySelector('.guide-log'),field=box.querySelector('input')
  const links={work:t('Projects','Proyectos'),about:t('About Carlos','Sobre Carlos'),contact:t('Contact Carlos','Contactar a Carlos'),experience:t('Experience','Experiencia'),education:t('Education','Formación'),skills:t('Tech stack','Tecnologías'),pdf:t('Download résumé','Descargar CV')}
  function say(text,refs=[],ask=false){
    const p=document.createElement('p')
    p.textContent=text
    if(ask)p.className='question'
    for(const id of refs){
      const a=document.createElement('a')
      a.textContent=(links[id]||view(id)?.name)+' ↗'
      a.href=id==='pdf'?'Carlos-Chile-'+t('en','es')+'.pdf':view(id)?'#chapter-'+id:'#'+id
      if(id==='pdf')a.download=''
      a.onclick=()=>box.close()
      p.append(a)
    }
    log.append(p)
    if(log.children.length>31)log.firstElementChild.remove()
    log.scrollTop=log.scrollHeight
    if(p.offsetHeight>log.clientHeight)p.scrollIntoView({block:'start'})
  }
  say(t('I’m Sora, your guide. Ask about Carlos’s projects, skills or availability.','Soy Sora, tu guía. Pregúntame por los proyectos, las habilidades o la disponibilidad de Carlos.'))
  function ask(q){
    if(!q.trim())return
    say(q,[],true)
    const [,answer,...refs]=retrieve(q)
    say(answer,refs)
    field.value=''
  }
  for(const q of t(['AI projects','Hackathon','Remote work','Contact'],['Proyectos IA','Hackatón','Trabajo remoto','Contacto'])){
    const chip=document.createElement('button')
    chip.textContent=q
    chip.onclick=()=>ask(q)
    box.querySelector('.guide-topics').append(chip)
  }
  launcher.onclick=()=>box.showModal()
  box.querySelector('.guide-cap button').onclick=()=>box.close()
  box.querySelector('form').onsubmit=e=>{e.preventDefault();ask(field.value)}
})()
