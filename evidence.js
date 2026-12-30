/* The counts below describe a dated public snapshot, never a live request from a visitor. */
;(() => {
  const profile = 'https://github.com/CarlosJChileS'
  const rastro = 'https://github.com/Marcwos/RastroSeguro_hackIAthon'
  const lab = document.createElement('section')
  lab.id='lab'
  const examples=[
    ['rastroseguro',tr('Fraud review','Revisión de fraude'),
      tr('I saved the assistant’s chat history so an analyst can return to a flagged claim and export a PDF with their findings.','Guardé el historial del asistente para que el analista pueda retomar un reclamo marcado y exportar sus hallazgos en PDF.'),
      rastro+'/commit/a8f9e7dc41bcc081b1945d4e370a37d3c4f2fa03'],
    ['mcp',tr('Developer tools','Herramientas para desarrollo'),
      tr('I built 13 MCP tools and two prompts that connect data governance requirements in Ecuador to technical checks and follow-up tasks.','Desarrollé 13 herramientas MCP y dos prompts que vinculan requisitos de gobernanza de datos en Ecuador con controles técnicos y acciones de seguimiento.'),
      profile+'/eculegaldev#readme'],
    ['exposia',tr('Speech and vision','Voz y visión'),
      tr('I added pronunciation feedback and integrated visual slide analysis so students can review their delivery and their slides in one place.','Añadí comentarios sobre pronunciación e integré el análisis visual de diapositivas para que los estudiantes revisen su exposición y su material en un solo lugar.'),
      'https://github.com/DweskZ/ExposiaClean/commit/5b24911b13e7fad082e98ff2d750c747b4b46ace'],
    ['yapa',tr('Financial agent','Agente financiero'),
      tr('I connected voice notes to transcription and a financial agent for recording expenses. I tested both microphone permission outcomes with Playwright.','Conecté las notas de voz con la transcripción y el agente financiero para registrar gastos. Probé con Playwright el flujo con y sin permiso de micrófono.'),
      'https://github.com/justinz12xd/HACKATON-TAWS/commit/edaa778235bb93c87c96b9b6559048a87a10fede'],
    ['mediciana',tr('Model monitoring','Monitoreo de modelos'),
      tr('I instrumented chat and recommendations to show how many tokens each feature consumes.','Añadí métricas al chat y a las recomendaciones para ver cuántos tokens consume cada función.'),
      'https://github.com/justinz12xd/MedicIAna/commit/28ed68902e9112aba416485ad8477bb482fa7f21']
  ]
  lab.innerHTML=`<h2>${tr('AI Laboratory','Laboratorio de IA')}</h2>
    <div class="lab-board"><div class="lab-choices"></div><div class="lab-notes" aria-live="polite" aria-atomic="true"></div></div>`
  const choices=lab.querySelector('.lab-choices')
  const notes=lab.querySelector('.lab-notes')
  examples.forEach(([id,area,work,proof],i)=>{
    const project=chapters.find(c=>c.id===id)
    const button=document.createElement('button')
    button.type='button'
    button.innerHTML=`<span>0${i+1}</span> ${project.name}`
    button.onclick=()=>{
      for(const sibling of choices.children)sibling.setAttribute('aria-pressed',String(sibling===button))
      notes.innerHTML=`<h3>${area}</h3><div class="engine-stack">${project.tech}</div><p>${work}</p><div class="evidence-links"><a href="#chapter-${id}">${tr('View project','Ver proyecto')} →</a><a href="${proof}">${tr('View code','Ver código')} ↗</a></div>`
    }
    choices.append(button)
  })
  choices.firstElementChild.click()
  document.querySelector('#experience').after(lab)

  const awards=document.createElement('section')
  awards.id='achievements'
  awards.innerHTML=`<h2>${tr('Achievements','Logros')}</h2>
    <div class="milestones">
      <div><small>Viamatica HackIAthon · 2026</small>
        <h3>${tr('Finalist with RastroSeguro','Finalista con RastroSeguro')}</h3>
        <p>${tr('Our team built a review workflow for suspicious insurance claims. My case reports let analysts share the evidence behind their decisions.','El equipo desarrolló un flujo de revisión de reclamos de seguros sospechosos. Con los informes que implementé, los analistas pueden compartir la evidencia de sus decisiones.')}</p>
        <a href="${rastro}/commit/b783dc6bcef88a4a01f3dc3ab4d35f13f84cca51">${tr('View PDF implementation','Ver implementación de informes PDF')} ↗</a>
      </div>
      <div><small>GitHub · <time datetime="2026-12-27">${tr('Dec 27, 2026','27 dic 2026')}</time></small>
        <h3>${tr('Public contributions','Contribuciones públicas')}</h3>
        <dl>
          <div><dt>${tr('Public repositories','Repositorios públicos')}</dt><dd>40</dd></div>
          <div><dt>${tr('Repositories excluding forks','Repositorios sin contar forks')}</dt><dd>38</dd></div>
          <div><dt><a href="${rastro}/commits?author=CarlosJChileS">${tr('My RastroSeguro commits','Mis commits en RastroSeguro')} ↗</a></dt><dd>25</dd></div>
        </dl>
        <a href="${profile}?tab=repositories">${tr('Browse GitHub','Explorar GitHub')} ↗</a>
      </div>
    </div>`
  document.querySelector('#education').before(awards)
  const languages=document.createElement('p')
  languages.className='profile-languages'
  languages.innerHTML=`<strong>${tr('Languages','Idiomas')}</strong> ${tr('Spanish · English B1','Español · Inglés B1')}`
  document.querySelector('#about').append(languages)
  const outcomes=[
    tr('I built a CRM that brings client records, cases, meetings and finances together for the legal team.','Desarrollé un CRM que reúne los datos de clientes, casos, reuniones y finanzas del estudio jurídico.'),
    tr('I automated recurring calculations and form entry for shipping documents.','Automaticé los cálculos repetitivos y el llenado de formularios para las guías de remisión.'),
    tr('I customized websites, organized page content and implemented basic search optimization.','Personalicé sitios web, organicé el contenido y apliqué técnicas básicas de posicionamiento en buscadores.'),
    tr('I built university applications and REST APIs backed by relational databases.','Desarrollé aplicaciones universitarias y APIs REST conectadas a bases de datos relacionales.')
  ]
  document.querySelectorAll('#jobs article').forEach((item,i)=>{
    const position=item.querySelector('strong')
    const role=document.createElement('h3')
    role.className='job-role'
    role.textContent=position.textContent
    position.remove()
    const employer=item.querySelector('h3')
    const organization=document.createElement('span')
    organization.className='job-employer'
    organization.textContent=employer.textContent
    employer.replaceWith(role,organization)
    item.querySelector('p').textContent=outcomes[i]
    const stack=document.createElement('div')
    stack.className='engine-stack'
    stack.textContent=['React · TypeScript · Supabase · PostgreSQL','JavaScript · Tampermonkey','WordPress · SEO','C# · ASP.NET Core · Blazor Server · SQL'][i]
    item.lastElementChild.append(stack)
    const marker=document.createElement('small')
    marker.className='mission-tag'
    marker.textContent=tr('Mission','Misión')+' 0'+(i+1)
    item.firstElementChild.prepend(marker)
  })
  lab.addEventListener('click',event=>{
    const a=event.target.closest('a[href^="#chapter-"]')
    if(!a||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
    const index=chapters.findIndex(c=>a.hash==='#chapter-'+c.id)
    if(index<0)return
    event.preventDefault()
    readerOrigin=a
    navigateChapter(index)
  })
})()

;(()=>{
  const finder=document.createElement('div')
  finder.className='project-finder'
  finder.innerHTML=`<label for="stack-filter">${tr('Explore projects by technology','Explorar proyectos por tecnología')}</label>
    <select id="stack-filter"><option value="">${tr('All technologies','Todas las tecnologías')}</option></select>
    <output for="stack-filter"></output><div class="matches"></div>`
  const select=finder.querySelector('select')
  const list=finder.querySelector('.matches')
  const groups=new Map()
  for(const chapter of chapters){
    for(const tech of chapter.tech.split(' · ')){
      if(!groups.has(tech))groups.set(tech,[])
      groups.get(tech).push(chapter)
    }
  }
  for(const tech of [...groups.keys()].sort((a,b)=>a.localeCompare(b))){
    select.add(new Option(tech+' ('+groups.get(tech).length+')',tech))
  }
  function update(){
    const matches=groups.get(select.value)||chapters
    finder.querySelector('output').textContent=matches.length+' / '+chapters.length
    list.replaceChildren()
    if(!select.value)return
    for(const chapter of matches){
      const link=document.createElement('a')
      link.href='#chapter-'+chapter.id
      link.textContent=chapter.name+' ↗'
      link.onclick=e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
        e.preventDefault()
        readerOrigin=link
        navigateChapter(chapters.indexOf(chapter))
      }
      list.append(link)
    }
  }
  select.onchange=update
  document.querySelector('#work h2').after(finder)
  update()
})()
