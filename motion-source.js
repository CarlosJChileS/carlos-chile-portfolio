import { animate, stagger } from 'animejs'
import { Vector3, Euler } from 'three'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const canvas = document.querySelector('#crane')
const pen = canvas.getContext('2d')
const frame = document.querySelector('.cover')
const pose = { yaw: -.36, pitch: .37, flap: .16 }
const rotation = new Euler()
const ink = '#160f18'
const colors = ['#ff4a4c', '#c61638', '#8c102c', '#ffaaa0', '#fff3da']

// Each face shares its fold with the adjacent piece of paper.
function draw() {
  const wingHeight = 1.12 + pose.flap
  const vertices = [
    [-.85,0,0],[.85,0,0],[0,-.58,0],[0,.52,0],
    [0,0,.54],[0,0,-.54],[-2.32,1.08,0],
    [1.34,1.33,0],[1.6,1.28,0],[2.05,.83,0],
    [-.88,wingHeight,2.0],[-.88,wingHeight,-2.0],
    [-.2,.42,1.13],[-.2,.42,-1.13],[.62,-.24,0]
  ]
  rotation.set(pose.pitch,pose.yaw,-.12)
  const points = vertices.map(v=>new Vector3(...v).applyEuler(rotation))
  const faces = [
    [0,6,3,1],[0,6,2,2],[1,7,8,0],[14,7,1,1],[7,8,9,2],
    [0,2,4,1],[1,2,4,2],[0,2,5,1],[1,2,5,2],
    [0,3,4,0],[1,3,4,3],[0,3,5,0],[1,3,5,3],
    [0,10,12,0],[0,12,4,1],[4,12,1,3],[10,12,1,0],
    [0,11,13,3],[0,13,5,1],[5,13,1,2],[11,13,1,0]
  ]
  const depth = ([a,b,c])=>points[a].z+points[b].z+points[c].z
  pen.clearRect(0,0,canvas.width,canvas.height)
  pen.lineJoin='round'
  pen.strokeStyle=ink
  pen.lineWidth=4
  for(const [a,b,c,color] of faces.sort((x,y)=>depth(x)-depth(y))){
    pen.beginPath()
    for(const i of [a,b,c]){
      const p=points[i]
      const scale=122/(1-p.z/12)
      pen.lineTo(330+p.x*scale,308-p.y*scale)
    }
    pen.closePath()
    pen.fillStyle=colors[color]
    pen.fill()
    pen.stroke()
  }
}
draw()
let flight
function turn(yaw,pitch,flap){
  if(reduced.matches)return
  flight?.pause()
  flight=animate(pose,{yaw,pitch,flap,duration:470,ease:'outQuad',onUpdate:draw})
}
frame.addEventListener('pointermove',event=>{
  const box=frame.getBoundingClientRect()
  turn(-.45+(event.clientX-box.left)/box.width*.94,.18+(event.clientY-box.top)/box.height*.43,.38)
})
frame.addEventListener('pointerleave',()=>turn(-.36,.37,.16))
if(!reduced.matches){
  animate('.intro > *',{opacity:[0,1],x:[-22,0],delay:stagger(65),duration:470,ease:'outCubic'})
  animate(canvas,{opacity:[0,1],x:[-36,0],y:[-48,0],rotate:[14,0],duration:830,ease:'outCubic'})
}
const panels=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue
    panels.unobserve(target)
    if(!reduced.matches)animate(target,{opacity:[.25,1],y:[18,0],duration:440,ease:'outCubic'})
  }
})
document.querySelectorAll('section:not(.hero) h2, article, footer').forEach(el=>panels.observe(el))

