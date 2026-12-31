;(()=>{
  if(location.hostname!=='carlos-chile-portfolio.vercel.app'||
     navigator.globalPrivacyControl||navigator.doNotTrack==='1')return

  const cleanUrl=event=>({...event,url:location.origin+location.pathname})
  window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}
  window.va('beforeSend',cleanUrl)
  window.si=window.si||function(){(window.siq=window.siq||[]).push(arguments)}
  window.si('beforeSend',cleanUrl)

  for(const feature of ['insights','speed-insights']){
    const script=document.createElement('script')
    script.src='/_vercel/'+feature+'/script.js'
    script.async=true
    document.head.append(script)
  }
})()
