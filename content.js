const projects=[
['RastroSeguro','Marcwos/RastroSeguro_hackIAthon','React · TypeScript · FastAPI','Viamatica HackIAthon 2026 finalist','Finalista de Viamatica HackIAthon 2026','Our team built a system that flags suspicious claims for human review. I added persistent chat history so analysts could resume an investigation and PDF reports to share their findings.','Nuestro equipo creó un sistema que prioriza reclamos sospechosos para revisión humana. Implementé el historial del asistente para retomar investigaciones y los informes PDF para compartir hallazgos.'],
['Brecha Tecnológica en el Ecuador','ULEAM','React · FastAPI · Python','Thesis · Data visualization','Tesis · Visualización de datos','Our thesis dashboard uses INEC and World Bank data to explore differences in technology access across Ecuador. I adapted the trend charts and correlation explorer to load from static data without waiting for the API.','En nuestra tesis usamos datos del INEC y del Banco Mundial para explorar las diferencias de acceso a la tecnología en Ecuador. Adapté los gráficos de tendencias y el explorador de correlaciones para que carguen desde datos estáticos sin esperar a la API.','https://brechatecnologicaenelecuador.vercel.app'],
['ExposIA Clean','DweskZ/ExposiaClean','React · NestJS · TypeScript','Presentation coaching','Oratoria','I integrated visual slide analysis and added pronunciation feedback to our presentation coach. I also redesigned the presentation library so students could filter their files and recognize them by thumbnail.','Integré el análisis visual de diapositivas y añadí comentarios sobre pronunciación al asistente de oratoria. También rediseñé la biblioteca para que los estudiantes pudieran filtrar y reconocer sus presentaciones por la miniatura.','https://exposia-clean.vercel.app'],
['AlertaViva','CarlosJChileS/AlertaViva','React · TypeScript · Leaflet · Supabase','Community support','Ayuda comunitaria','I used shared location data to rank nearby help before distant options. I also added volunteer group registration and fixed stale category filters when people switched provinces.','Usé la ubicación compartida para mostrar primero la ayuda cercana. Añadí la inscripción en grupos de voluntariado y corregí los filtros que quedaban desactualizados al cambiar de provincia.','https://alertaviva.vercel.app/mapa'],
['ILIA','lesquel/ilia','Python · RustFS','AI education','Formación en IA','I added grading, notifications and resubmissions to the coding lab so students could act on instructor feedback without leaving the platform.','Añadí calificaciones, avisos y reentregas al laboratorio de programación para que los estudiantes pudieran corregir sus ejercicios sin salir de la plataforma.'],
['MCP Leyes Ecuador para Desarrolladores','CarlosJChileS/eculegaldev','TypeScript · MCP · stdio','Developer tools','Herramientas de desarrollo','I built a local Model Context Protocol server that helps developers map Ecuadorian data governance requirements to technical controls and track corrective actions.','Desarrollé un servidor local de Model Context Protocol que ayuda a los equipos a vincular requisitos ecuatorianos de gobernanza de datos con controles técnicos y dar seguimiento a las correcciones.']]
const otherProjects=[
['LearnPro Academy','learnpro-academy','Course platform with Stripe subscriptions and 30 Supabase Edge Functions.','Plataforma de cursos con suscripciones de Stripe y 30 funciones de Supabase.'],
['TaskMate','taskmate','Task manager with a PostgreSQL database and automated Azure deployments.','Gestor de tareas con PostgreSQL y despliegues automáticos en Azure.'],
['AI or Real?','ai-or-real-quiz','Multiplayer quiz with gesture controls using OpenCV and MediaPipe.','Juego multijugador con control por gestos mediante OpenCV y MediaPipe.'],
['Clean Architecture Todo API','clean-architecture-todo-api','TypeScript REST API with interchangeable data sources.','API REST en TypeScript con fuentes de datos intercambiables.'],
['Portfolio','carlos-chile-portfolio','Source code for this bilingual site and its coastal illustration.','Código de esta web bilingüe y su ilustración costera.']]
const jobs=[
['Law firm','May 2026 – Nov 2026','May 2026 – nov 2026','Developer & systems lead','Desarrollador y responsable de sistemas','I built a CRM for client records, cases, meetings and finances with React, TypeScript, Supabase and PostgreSQL.','Desarrollé un CRM para gestionar clientes, casos, reuniones y finanzas con React, TypeScript, Supabase y PostgreSQL.'],
['Fábrica Manabita de Comercio','Aug 2026 – Oct 2026','Ago 2026 – oct 2026','Data entry & automation','Ingreso de datos y automatización','I automated repetitive calculations and form entry for shipping documents with JavaScript and Tampermonkey.','Automaticé cálculos repetitivos y el registro de datos de guías de remisión con JavaScript y Tampermonkey.'],
['METAPHONE','Jul 2025 – Aug 2026','Jul 2025 – ago 2026','WordPress developer','Desarrollador WordPress','I customized WordPress websites, structured content and implemented basic SEO.','Personalicé sitios WordPress, organicé contenidos y apliqué técnicas básicas de SEO.'],
['DIIT · ULEAM','Oct 2025 – Jul 2026','Oct 2025 – jul 2026','Full-stack developer intern','Pasante de desarrollo full-stack','I developed university applications and REST APIs with C#, ASP.NET Core, Blazor Server and relational databases.','Desarrollé aplicaciones universitarias y API REST con C#, ASP.NET Core, Blazor Server y bases de datos relacionales.']]
const es=new URLSearchParams(location.search).get('lang')==='es'
const tr=(a,b)=>es?b:a
document.documentElement.lang=tr('en','es')
document.querySelectorAll('[data-es]').forEach(el=>{if(es)el.textContent=el.dataset.es})
const lang=document.querySelector('#lang')
lang.textContent=tr('EN / es','ES / en')
lang.onclick=()=>location.search=es?'':'?lang=es'
document.querySelector('#cv').href+=location.search
const resume=document.body.classList.contains('resume')
document.querySelector('#projects').innerHTML=projects.slice(0,resume?3:6).map(([name,path,stack,en,sp,a,b,demo])=>{
 const team=!path.startsWith('Carlos')
 return `<article><div><h3>${name}</h3><small>${tr(en,sp)}</small></div><div><p>${tr(a,b)}</p><div class="tech">${stack}</div></div><div class="links">${demo?`<a href="${demo}">${tr('Live demo','Ver demo')} ↗</a>`:''}${path==='ULEAM'?'':`<a href="https://github.com/${path}${team?'/commits?author=CarlosJChileS':''}">${team?tr('My commits','Mis commits'):tr('Source','Código')} ↗</a>`}</div></article>`
}).join('')
document.querySelector('#jobs').innerHTML=jobs.map(([name,en,sp,a,b,c,d])=>`<article><div><h3>${es&&name==='Law firm'?'Estudio jurídico':name}</h3><time>${tr(en,sp)}</time></div><div><strong>${tr(a,b)}</strong><p>${tr(c,d)}</p></div></article>`).join('')
if(!resume){
document.querySelector('#others').innerHTML=otherProjects.map(([name,repo,en,sp])=>
 `<article><h3>${repo==='carlos-chile-portfolio'?tr(name,'Portafolio'):name}</h3><p>${tr(en,sp)}</p><a href="https://github.com/CarlosJChileS/${repo}">${tr('Source','Código')} ↗</a></article>`
).join('')
const contributions=[
['Yapa','justinz12xd/HACKATON-TAWS','I connected voice recording to transcription and the finance agent. I tested both microphone permission outcomes with Playwright.','Conecté la grabación de voz con la transcripción y el agente financiero. Probé con Playwright los casos de permiso de micrófono concedido y denegado.'],
['WatchHub','4NDR3S-01/ModeladoWatchub','I refactored the OMDb integration, added playback progress and worked on Stripe payments.','Refactoricé la integración con OMDb, añadí el progreso de reproducción y trabajé en los pagos con Stripe.'],
['MedicIAna','justinz12xd/MedicIAna','I added severity levels to triage logic and tracked model token usage in chat and recommendations.','Añadí niveles de gravedad al triaje y métricas de consumo de tokens en el chat y las recomendaciones.'],
['Aristóteles','justinz12xd/Arist-teles','I implemented chat session storage locally and integrated Supabase for sessions and messages.','Implementé el almacenamiento local de sesiones de chat e integré Supabase para gestionar sesiones y mensajes.'],
['SIAP','marco-zambrano/SIAP--autocomplete-script','I added persistent settings and support for forms embedded across multiple frames.','Añadí persistencia al panel y soporte para formularios distribuidos en varios marcos de la página.'],
['Dashboard Ambiental','DweskZ/Dashboard_Ambiental','I split the Vue frontend into modules and built the login and registration screens.','Organicé el frontend de Vue en módulos y desarrollé las pantallas de acceso y registro.']]
document.querySelector('#teams').innerHTML=contributions.map(([name,path,a,b])=>`<article><div><h3>${name}</h3><small>${path}</small></div><p>${tr(a,b)}</p><a href="https://github.com/${path}/commits?author=CarlosJChileS">${tr('My commits','Mis commits')} ↗</a></article>`).join('')
document.querySelectorAll('#projects h3').forEach((title,i)=>{
const path=projects[i][1]
title.insertAdjacentHTML('afterend',`<small>${path.startsWith('Carlos')?tr('Own repository','Repositorio propio'):tr('Team','Equipo')+' · '+path.split('/')[0]}</small>`)
})
}

if(resume){
 document.querySelector('#pdf').href='Carlos-Chile-'+tr('en','es')+'.pdf'
 document.querySelectorAll('#jobs article').forEach((row,i)=>{
  const [name,en,sp,a,b,c,d]=jobs[i]
  row.innerHTML=`<h3>${tr(a,b)} | ${es&&name==='Law firm'?'Estudio jurídico':name}</h3><time>${tr(en,sp)}</time><p>${tr(c,d)}</p>`
 })
 document.querySelectorAll('#projects article').forEach(row=>{
  const label=row.querySelector('small')
  row.querySelector('h3').after(label.textContent+' | '+row.querySelector('.tech').textContent)
  label.remove()
  row.querySelector('.tech').remove()
 })
}
