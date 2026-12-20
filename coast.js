const ctx=document.querySelector('canvas').getContext('2d')
ctx.scale(2,2)
const ink='#075b54',paper='#f8f7f1'
ctx.fillStyle='#f16a42'
ctx.beginPath();ctx.arc(422,173,105,0,7);ctx.fill()
let seed=41
function random(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=0;i<7000;i++){
 let x=random()*650,y=random()*520
 if(Math.hypot(x-422,y-173)<105){ctx.fillStyle='#ffffff55';ctx.fillRect(x,y,1,1)}
}
ctx.strokeStyle=ink
function wave(x,t){
 return 259+t*205+(6+23*t)*Math.sin(x/67+t*7)+5*Math.cos(x/29+t*5)+
  Math.sin(x/115-2*t)*18-125*Math.exp(-(((x-125-t*160)/113)**2))*(1-t)**3-92*Math.exp(-(((x-580+t*100)/110)**2))*(1-t)**2
}
for(let i=0;i<92;i++){
 let t=i/91
 ctx.beginPath()
 for(let x=2+98*t;x<648-52*t;x+=2)ctx.lineTo(x,wave(x,t))
 ctx.lineWidth=1.25;ctx.stroke()
 ctx.lineTo(650,530);ctx.lineTo(0,530);ctx.fillStyle=paper;ctx.fill()
}
for(const [x,y,s] of [[240,103,12],[275,82,8],[205,79,6]]){
 ctx.beginPath();ctx.moveTo(x-s,y-4);ctx.quadraticCurveTo(x-3,y-4,x,y);ctx.quadraticCurveTo(x+4,y-6,x+s,y-6);ctx.lineWidth=2;ctx.stroke()
}
