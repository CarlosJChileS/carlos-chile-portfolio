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
