const { readFileSync, mkdirSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')
const { runInNewContext } = require('node:vm')

const origin = 'https://carlos-chile-portfolio.vercel.app'
const root = __dirname
const content = readFileSync(join(root, 'content.js'), 'utf8')
const cases = readFileSync(join(root, 'cases.js'), 'utf8')
const data = content.split(/^const es=/m)[0]
const { projects, contributions, otherProjects, caseStudies, stories, chapterIds } =
  runInNewContext(data + '\n' + cases + '\n;({ projects, contributions, otherProjects, caseStudies, stories, chapterIds })')

const locales = ['en', 'es']
const directory = { en: 'projects', es: 'proyectos' }
const titles = { en: 'Project case studies', es: 'Casos de proyectos' }
const escape = (value) => String(value).replace(/[&<>"']/g, character =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[character])
const pagePath = (lang, slug = 'index') => directory[lang] + '/' + slug + '.html'
const repoUrl = (repo, team) => 'https://github.com/' + repo + (team ? '/commits?author=CarlosJChileS' : '')

function makeCase(id, index, lang) {
  const isSpanish = lang === 'es'
  const featured = projects[index]
  const team = contributions[index - projects.length]
  const extra = otherProjects[index - projects.length - contributions.length]
  const caseStudy = caseStudies[index]?.[lang]
  const story = stories[index - projects.length]
  const path = featured?.[1] || team?.[1] || 'CarlosJChileS/' + extra?.[1]
  return {
    id,
    name: (featured || team || extra)[0],
    tech: featured?.[2] || story[0],
    challenge: caseStudy?.[0] || story[isSpanish ? 2 : 1],
    role: caseStudy?.[1] || story[isSpanish ? 4 : 3] || (team || extra)[isSpanish ? 3 : 2],
    architecture: caseStudy?.[2],
    demo: featured?.[7],
    code: path === 'ULEAM' ? null : repoUrl(path, Boolean(team || (featured && !path.startsWith('CarlosJChileS/'))))
  }
}

function alternates(slug, xml = false) {
  return locales.map(lang => {
    const url = origin + '/' + pagePath(lang, slug)
    return xml
      ? '<xhtml:link rel="alternate" hreflang="' + lang + '" href="' + url + '"/>'
      : '<link rel="alternate" hreflang="' + lang + '" href="' + url + '">'
  }).join('\n')
}

function html(lang, slug, title, description, body, image = 'share.jpg') {
  const other = lang === 'en' ? 'es' : 'en'
  const url = origin + '/' + pagePath(lang, slug)
  const home = lang === 'es' ? '../index-es.html' : '../'
  const e = escape
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(description)}">
<link rel="canonical" href="${url}">
${alternates(slug)}
<meta property="og:type" content="article">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${origin}/${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../mark.svg">
<link rel="stylesheet" href="../case-pages.css">
</head>
<body>
<header><a href="${home}">Carlos Chile</a><a href="../${pagePath(other, slug)}" hreflang="${other}">${other === 'es' ? 'Español' : 'English'}</a></header>
<main>${body}</main>
<script defer src="../telemetry.js"></script>
</body>
</html>
`
}

const sitemap = [
  [origin + '/', 'en', origin + '/index-es.html'],
  [origin + '/index-es.html', 'es', origin + '/'],
  [origin + '/resume.html', 'en', origin + '/resume.html?lang=es'],
  [origin + '/resume.html?lang=es', 'es', origin + '/resume.html']
].map(([url, lang, other]) => `<url><loc>${url}</loc>
<xhtml:link rel="alternate" hreflang="${lang}" href="${url}"/>
<xhtml:link rel="alternate" hreflang="${lang === 'en' ? 'es' : 'en'}" href="${other}"/>
</url>`)

const spanishTitle = 'Carlos Chile | Desarrollador de IA aplicada y full-stack en Ecuador'
const spanishDescription = 'Portafolio de Carlos Chile, desarrollador en Manta, Ecuador. Conoce su trabajo con Python, FastAPI, .NET y React en RastroSeguro, ExposIA y otros proyectos.'
const spanishHome = readFileSync(join(root, 'index.html'), 'utf8')
  .replace('<html lang="en"', '<html lang="es"')
  .replace(/(<([\w-]+)\b[^>]*\bdata-es="([^"]*)"[^>]*>)([^<]*)(<\/\2>)/g,
    (_, opening, tag, spanish, english, closing) => opening + escape(spanish.replace(/&amp;/g, '&')) + closing)
  .replace(/<title>[^<]+<\/title>/, '<title>' + spanishTitle + '</title>')
  .replace(/(rel="canonical" href=")[^"]*/, '$1' + origin + '/index-es.html')
  .replace(/(property="og:url" content=")[^"]*/, '$1' + origin + '/index-es.html')
  .replace(/(property="og:title" content=")[^"]*/, '$1' + spanishTitle)
  .replace(/((?:name="description"|property="og:description") content=")[^"]*/g, '$1' + spanishDescription)
  .replace('property="og:locale" content="en_US"', 'property="og:locale" content="es_EC"')
  .replace('property="og:locale:alternate" content="es_EC"', 'property="og:locale:alternate" content="en_US"')
  .replace('href="projects/index.html"', 'href="proyectos/index.html"')
writeFileSync(join(root, 'index-es.html'), spanishHome)

for (const lang of locales) {
  const es = lang === 'es'
  const label = (en, spanish) => es ? spanish : en
  const e = escape
  const studies = chapterIds.map((id, index) => makeCase(id, index, lang))
  mkdirSync(join(root, directory[lang]), { recursive: true })
  const overview = studies.map(({ id, name, tech, challenge }) =>
    `<li><h2><a href="${id}.html">${e(name)}</a></h2><p>${e(challenge)}</p><small>${e(tech)}</small></li>`
  ).join('\n')
  const intro = label('Applied AI, full-stack development and data visualization projects by Carlos Chile.', 'Proyectos de IA aplicada, desarrollo full-stack y visualización de datos de Carlos Chile.')
  writeFileSync(join(root, pagePath(lang)), html(lang, 'index', titles[lang] + ' | Carlos Chile', intro,
    `<h1>${titles[lang]}</h1><p>${intro}</p><ul class="case-directory">${overview}</ul>`))
  for (const [index, study] of studies.entries()) {
    const { id, name, challenge, role, tech, architecture, code, demo } = study
    const shot = 'shots/' + index + '.jpg'
    const resources = [demo && `<a href="${e(demo)}">${label('Live demo', 'Ver demo')}</a>`,
      code && `<a href="${e(code)}">${label('Code and contributions', 'Código y contribuciones')}</a>`].filter(Boolean).join(' · ')
    const feature = id === 'rastroseguro'
      ? `<p><a href="../shots/rastro-historial.webp">${label('Assistant history (demo)', 'Historial del asistente (demo)')}</a> · <a href="../shots/rastro-informe.webp">${label('PDF report (demo)', 'Informe PDF (demo)')}</a></p>` : ''
    const body = `<article>
<p><a href="index.html">← ${titles[lang]}</a></p>
<h1>${e(name)}</h1>
<h2>${label('Challenge', 'El reto')}</h2><p>${e(challenge)}</p>
<h2>${label('My contribution', 'Mi aporte')}</h2><p>${e(role)}</p>
<h2>${label('Technologies', 'Tecnologías')}</h2><p>${e(tech)}</p>
${architecture ? `<h2>${label('Architecture', 'Arquitectura')}</h2><p>${e(architecture)}</p>` : ''}
${resources ? `<p>${resources}</p>` : ''}
<figure><a href="../${shot}"><img src="../${shot}" width="1360" height="820" loading="lazy" alt="${e(label('Screenshot of ', 'Captura de ') + name)}"></a></figure>
${feature}
</article>`
    writeFileSync(join(root, pagePath(lang, id)), html(lang, id, name + ' | Carlos Chile', role, body, shot))
  }
  for (const slug of ['index', ...chapterIds]) {
    sitemap.push(`<url><loc>${origin}/${pagePath(lang, slug)}</loc>\n${alternates(slug, true)}\n</url>`)
  }
}
writeFileSync(join(root, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + sitemap.join('\n') + '\n</urlset>\n')
