import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

async function enhance(){
 const shelf=document.querySelector('.shelf')
 const buttons=Array.from(shelf.children)
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
 const [{scene},atlas,city]=await Promise.all([new GLTFLoader().loadAsync('library.glb'),new T.TextureLoader().loadAsync('covers.webp'),new T.TextureLoader().loadAsync('citadel.webp'),document.fonts.ready])
 const dyes={'0':0x98162e,'1':0x302036,'2':0x661429,'3':0x261726,'4':0x851c29,Walnut:0x28151f,Brass:0xdf9d68}
 scene.traverse(o=>{
   if(o.isMesh && Object.hasOwn(dyes,o.material.name))o.material.color.setHex(dyes[o.material.name])
 })
 const rim=new T.DirectionalLight(0xff193a,2.4)
 rim.position.set(1,2,-4)
 scene.add(rim)
 const light=new T.PointLight(0xffbb87,0,8,2)
 scene.add(light)
 if(!matchMedia('(pointer:coarse)').matches){
   renderer.shadowMap.enabled=true
   sunShadows()
 }
 function sunShadows(){
   rim.castShadow=true
   rim.position.set(3,7,-5)
   Object.assign(rim.shadow.camera,{left:-11,right:11,top:8,bottom:-8,near:.1,far:26})
   rim.shadow.camera.updateProjectionMatrix()
   rim.shadow.mapSize.set(1024,1024)
   rim.shadow.normalBias=.035
   scene.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=o.material.name!=='Walnut'}})
 }
 const camera=new T.OrthographicCamera(-8.5,8.5,3.65,-3.65,.1,60)
 camera.position.set(0,3.6,25)
 camera.lookAt(0,0,0)
 const sun=new T.DirectionalLight(0xffefd9,2.15)
 sun.position.set(-5,9,6)
 scene.add(sun,new T.HemisphereLight(0xfffaff,0xe6cfc4,1.68))
 function panel(parent,w,h,x,y,z,turn,paint){
   const c=document.createElement('canvas')
   c.width=Math.round(w*175);c.height=Math.round(h*175)
   const ctx=c.getContext('2d')
   paint(ctx,c.width,c.height)
   const map=new T.CanvasTexture(c)
   map.colorSpace=T.SRGBColorSpace
   map.anisotropy=4
   const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}))
   plane.position.set(x,y,z)
   plane.rotation.y=turn
   parent.add(plane)
   return ()=>{map.needsUpdate=true;request()}
 }
 const half=Math.PI/2
 const books=buttons.map((b,i)=>{
   const body=scene.getObjectByName('volume'+i)
   const lid=scene.getObjectByName('lid'+i)
   const hinge=new T.Group()
   hinge.position.set(.45,0,-.03)
   body.add(hinge)
   hinge.add(lid)
   lid.position.set(0,0,-1.5)
   const art=chapters[i].art
   const name=b.getAttribute('aria-label')
   function title(g,text,x,y,size,max){
     g.fillStyle='#fff1d3';g.textAlign='center';g.textBaseline='middle'
     g.font=size+'px Anton, sans-serif'
     g.fillText(text,x,y,max)
   }
   panel(body,.85,4.38,0,0,.244,0,(g,w,h)=>{
     const sky=city.image
     const stripe=g.createLinearGradient(0,0,0,h)
     stripe.addColorStop(0,'#af112b')
     stripe.addColorStop(.22,'#240c17')
     stripe.addColorStop(.64,'#130910')
     stripe.addColorStop(1,'#68071b')
     g.fillStyle=stripe
     g.fillRect(0,0,w,h)
     g.drawImage(sky,i*sky.width/15,0,sky.width/15,sky.height,0,h*.26,w,h*.72)
     g.fillStyle='#10071077'
     g.fillRect(0,h*.24,w,h*.66)
     g.fillStyle='#ffbf93'
     g.fillRect(0,149,w,3)
     g.fillRect(0,h-32,w,3)
     g.shadowColor='#07040a';g.shadowBlur=10;g.shadowOffsetY=4
     title(g,String(i+1).padStart(2,'0'),w/2,80,70,w*.88)
     g.translate(w/2,h*.56);g.rotate(half)
     title(g,name,0,0,61,h*.69)
   })
   panel(lid,2.87,4.3,.051,0,0,half,(g,w,h)=>{
     const a=atlas.image,dx=a.width/4,dy=a.height/4
     g.drawImage(a,(art%4+.22)*dx,Math.floor(art/4)*dy,.56*dx,dy,0,0,w,h*.82)
     title(g,name,w/2,h*.91,54,w*.94)
   })
   panel(lid,2.85,4.23,-.051,0,0,-half,(g,w,h)=>{
     g.fillStyle='#f8efdd';g.fillRect(0,0,w,h)
     const a=atlas.image,dx=a.width/4,dy=a.height/4
     g.drawImage(a,art%4*dx,Math.floor(art/4)*dy,dx,dy,16,95,w-32,325)
     g.fillStyle='#211f20';g.textAlign='center';g.font='53px Anton, sans-serif'
     g.fillText(name,w/2,535,w-34)
     g.fillStyle='#952539';g.fillText('— '+String(i+1).padStart(2,'0')+' —',w/2,642)
   })
   let load
   const refresh=panel(body,2.8,4.3,.425,0,-1.55,half,(g,w,h)=>{
     g.fillStyle='#fff9ee';g.fillRect(0,0,w,h)
     g.fillStyle='#211f20';g.textAlign='center';g.font='46px Anton, sans-serif'
     g.fillText(name,w/2,105,w-32)
     g.font='bold 24px sans-serif'
     g.fillText(chapters[i].tech,w/2,h-83,w-30)
     load=()=>{
       const img=new Image()
       img.onload=()=>{
         const k=Math.min((w-20)/img.width,(h-285)/img.height)
         g.drawImage(img,(w-img.width*k)/2,(h-img.height*k)/2,img.width*k,img.height*k)
         refresh()
       }
       img.src=chapters[i].images[0].src
     }
   })
   return {body,hinge,load,t:0}
 })
 atlas.dispose()
 city.dispose()
 let selected=-1,frame,last=0
 function request(){if(!frame)frame=requestAnimationFrame(draw)}
 function choose(i){
   selected=i
   if(i>=0&&books[i].load){books[i].load();books[i].load=null}
   request()
 }
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 function draw(now){
   frame=0
   const dt=Math.min(50,now-last)
   last=now
   books.forEach((book,i)=>{
     const goal=i===selected?1:0
     if(book.t===goal)return
     const t=book.t=motion.matches?goal:Math.min(1,Math.max(0,book.t+dt*(goal?1/1100:-1/470)))
     const out=ease(t/.36),turn=ease((t-.28)/.35),open=ease((t-.64)/.36)
     book.body.position.set(i-7+turn*(Math.max(-5,Math.min(5,i-7))-(i-7)-1.45*(1-open)),.78*out,3.94*out)
     book.body.rotation.y=-half*turn
     book.hinge.rotation.y=-3.02*open
     if(t!==goal)request()
   })
   const lit=books[selected]
   light.intensity=lit?lit.t*5:0
   if(lit)light.position.set(lit.body.position.x,2.8,5)
   renderer.render(scene,camera)
 }
 const stage=document.createElement('div')
 stage.className='bookstage'
 stage.append(canvas,...buttons)
 shelf.replaceChildren(stage)
 shelf.classList.add('rendered')
 buttons.forEach((b,i)=>{
   const preview=b.onfocus
   let wasOpen=false
   b.onpointerdown=e=>{wasOpen=e.pointerType==='touch'&&selected===i}
   b.onpointerenter=e=>{if(e.pointerType==='mouse'){preview();choose(i)}}
   b.addEventListener('focus',()=>choose(i))
   b.onclick=e=>{
     if(wasOpen&&e.detail){wasOpen=false;choose(-1);return}
     preview()
     choose(i)
     shelf.scrollTo({left:(Math.max(-5,Math.min(5,i-7))/17+.5)*stage.clientWidth-shelf.clientWidth/2,behavior:motion.matches?'instant':'smooth'})
   }
 })
 shelf.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')choose(-1)})
 shelf.addEventListener('focusout',e=>{if(!shelf.contains(e.relatedTarget))choose(-1)})
 new ResizeObserver(()=>{
   renderer.setPixelRatio(Math.min(devicePixelRatio,2))
   renderer.setSize(stage.clientWidth,stage.clientHeight,false)
   request()
 }).observe(stage)
 canvas.addEventListener('webglcontextrestored',request)
}
const observer=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){observer.disconnect();enhance().catch(e=>console.warn('Using CSS shelf',e))}
},{rootMargin:'500px'})
observer.observe(document.querySelector('.shelf'))
