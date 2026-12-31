const caseStudies = [
  {
    en: [
      'Insurance analysts needed to identify suspicious claims while retaining context across review sessions.',
      'I saved each conversation so an analyst can reopen a claim with its history intact. I also added PDF reports to share findings with the review team.',
      'React and TypeScript frontend with FastAPI services.'
    ],
    es: [
      'Los analistas de seguros necesitaban detectar reclamos sospechosos y conservar el contexto entre sesiones.',
      'Guardé las conversaciones para que el analista pueda reabrir cada reclamo con su historial. También añadí informes PDF para compartir los hallazgos con el equipo de revisión.',
      'Interfaz con React y TypeScript, conectada a servicios FastAPI.'
    ]
  },
  {
    en: [
      'The thesis needed to make regional differences in technology access understandable from INEC and World Bank data.',
      'I changed two views, trend charts and the correlation explorer, to load static datasets. Readers can explore both before the API responds.',
      'React dashboard, FastAPI and Python data processing.'
    ],
    es: [
      'La tesis necesitaba explicar las diferencias regionales de acceso a la tecnología con datos del INEC y del Banco Mundial.',
      'Adapté dos vistas para que carguen datos estáticos. Así se pueden consultar las tendencias y explorar correlaciones sin esperar la respuesta de la API.',
      'Panel en React, FastAPI y procesamiento de datos con Python.'
    ]
  },
  {
    en: [
      'Students needed feedback on slide visuals and spoken delivery, plus a clearer way to find stored presentations.',
      'Integrated visual slide analysis and pronunciation feedback, then added thumbnail previews and library filters.',
      'React and TypeScript client with NestJS services.'
    ],
    es: [
      'Los estudiantes necesitaban evaluar tanto las diapositivas como su exposición, y encontrar presentaciones guardadas.',
      'Integré análisis visual de diapositivas y comentarios de pronunciación, además de miniaturas y filtros en la biblioteca.',
      'Cliente con React y TypeScript, y servicios NestJS.'
    ]
  },
  {
    en: [
      'During flood response, people needed to find nearby aid and coordinate volunteer groups across provinces.',
      'Used shared location data to prioritize nearby help, added group registration and fixed stale province category filters.',
      'React, TypeScript, Leaflet and Supabase.'
    ],
    es: [
      'Durante una emergencia por inundación, las personas necesitaban ubicar ayuda cercana y coordinar voluntarios entre provincias.',
      'Usé la ubicación compartida para priorizar la ayuda próxima, añadí registro de grupos y corregí filtros desactualizados al cambiar de provincia.',
      'React, TypeScript, Leaflet y Supabase.'
    ]
  },
  {
    en: [
      'Learners needed a way to act on instructor feedback within the coding lab.',
      'Added grading, notifications and resubmissions so students could revise exercises without leaving the platform.',
      'Python application with RustFS storage.'
    ],
    es: [
      'Los estudiantes necesitaban aplicar los comentarios del instructor dentro del laboratorio de programación.',
      'Añadí calificaciones, avisos y reentregas para corregir ejercicios sin salir de la plataforma.',
      'Aplicación en Python con almacenamiento RustFS.'
    ]
  },
  {
    en: [
      'Developers needed to translate Ecuadorian data-governance obligations into concrete technical controls and follow-up work.',
      'I built a local MCP server with 13 tools and two prompts. Development teams can map requirements to controls, review findings and track corrective work.',
      'TypeScript Model Context Protocol server over stdio.'
    ],
    es: [
      'Los desarrolladores necesitaban convertir obligaciones ecuatorianas de gobernanza de datos en controles técnicos y tareas de seguimiento.',
      'Desarrollé un servidor MCP local con 13 herramientas y dos prompts. El equipo puede relacionar cada requisito con controles, revisar hallazgos y dar seguimiento a las correcciones.',
      'Servidor Model Context Protocol en TypeScript mediante stdio.'
    ]
  }
]

const chapterIds = ['rastroseguro','brecha','exposia','alertaviva','ilia','mcp','yapa','watchhub','mediciana','aristoteles','siap','ambiental','learnpro','taskmate','ai-or-real']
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
