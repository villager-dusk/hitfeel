const el=id=>document.getElementById(id)
const scenes=[...document.querySelectorAll('canvas')].map(c=>c.getContext('2d'))
const presets=[[92,10,48,28,62,34],[27,3,14,12,25,12],[155,17,92,39,92,54],[50,0,8,8,0,4]]
const specs=[['Hitstop',200,'ms'],['Camera shake',22,'px'],['Sparks',100,''],['Squash',44,'%'],['Flash',110,'ms'],['Recoil',60,'px']]
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const values=location.hash.slice(1).split(',').map(Number)
const sliders=specs.map(([name,max,unit],i)=>{
  const label=document.createElement('label')
  label.innerHTML=name+'<output></output><input aria-label="'+name+'" type=range max='+max+'>'
  document.querySelector('article').append(label)
  const s=label.lastChild
  s.oninput=()=>{label.querySelector('output').value=s.value+' '+unit;el('preset').selectedIndex=4}
  return s
})
const settings=()=>sliders.map(s=>+s.value)
function apply(v,index){
  sliders.forEach((s,i)=>{s.value=v[i];s.oninput()})
  el('preset').selectedIndex=index
}
if(values.length===6 && values.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=specs[i][1]))apply(values,4)
else apply(presets[reduced?3:0],reduced?3:0)
function draw(c,ms,v){
  const fx=feedback(ms,v)
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
  c.save()
  rect(0,0,480,240,'#231c43')
  c.translate(Math.round(fx.dx),Math.round(fx.dy))
  for(let i=0;i<80;i++)rect(i*173%520-20,i*i*7%166,2,2,'#8176b5')
  for(let i=-1;i<18;i++){
    const h=32+Math.abs(i*77%63)
    rect(i*32,186-h,30,h,'#33295b')
    rect(i*32+5,193-h,6,4,'#625398')
  }
  rect(-30,186,540,80,'#17162e')
  for(let i=0;i<6;i++)rect(-30,186+i*i*3,540,2,'#45396c')
  for(let i=-6;i<=6;i++)rect(240+i*52,188,2,80,'#342d54')
  rect(243+fx.offset,187,110,8,'#090b20')
  function sprite(rows,x,y,palette){
    rows.forEach((row,j)=>[...row].forEach((k,i)=>{if(+k)rect(x+i*6,y+j*6,6,6,palette[k])}))
  }
  c.save()
  c.translate(298+fx.offset,188)
  c.scale(fx.scaleX,fx.scaleY)
  sprite(['00000111111100000','00011333333311000','00134444333333100','01344333333333310','01333333333333310','13333313333133331','13333313333133331','13322333333332231','13333331111333331','12333333333333321','01222222222222210','00111111111111100'],-51,-72,
    fx.bright?['','#fff','#fff','#fff','#fff']:['','#10122b','#28b597','#81f5ae','#e4ffe2'])
  c.restore()
  const x=ms<0?Math.max(0,1+ms/140)**3:Math.max(0,1-fx.elapsed/195)**2
  c.translate(Math.round(104*x),0)
  rect(-155,146,216,23,'#a780ff')
  sprite(['00000111111000','00001444443110','00014333333331','11113333333331','12313333333331','12313331111110','12312213333310','11112222222100','00001111111000'],60,126,['','#130e29','#bd3353','#ff6359','#ffbea1'])
  c.translate(246-104*x,148)
  fx.sparks.forEach(({x,y,angle,size},i)=>{
    c.save();c.translate(x,y);c.rotate(angle)
    rect(0,-2,28*size,5*size,['#fffada','#ff9856','#d6ff58'][i%3])
    c.restore()
  })
  c.restore()
}
function render(ms){
  draw(scenes[0],ms,[0,0,0,0,0,0])
  draw(scenes[1],ms,settings())
}
let start=performance.now(),loop=!reduced,once=false,held=-220
function punch(){start=performance.now();once=true}
function frame(now){
  if(loop||once){
    held=(now-start)%1550-220
    if(!loop&&now-start>1050){once=false;held=-220}
  }
  render(held)
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
el('preset').onchange=e=>{const i=e.target.selectedIndex;apply(presets[i],i);punch()}
el('hit').onclick=punch
scenes.forEach(c=>c.canvas.onclick=punch)
window.onkeydown=e=>{if(e.code==='Space'&&e.target===document.body){e.preventDefault();punch()}}
function status(){el('play').textContent=loop?'Pause':'Auto play'}
status()
el('play').onclick=()=>{loop=!loop;once=false;status();if(loop)punch()}
async function copy(id,str){
  const box=document.querySelector('textarea')
  box.hidden=true
  try{
    await navigator.clipboard.writeText(str)
    const b=el(id)
    b.dataset.original ||= b.textContent
    b.textContent='Copied!'
    setTimeout(()=>b.textContent=b.dataset.original,1300)
  }catch{box.hidden=false;box.value=str;box.select()}
}
el('share').onclick=()=>copy('share',location.href.split('#')[0]+'#'+settings())
el('code').onclick=()=>copy('code',feedback.toString()+'\nconst sampleHit = ms => feedback(ms,['+settings()+']);')
el('json').onclick=()=>{
  const a=document.createElement('a')
  a.href='data:application/json,'+encodeURIComponent(JSON.stringify(Object.fromEntries(specs.map(([name],i)=>[name,settings()[i]])),null,2))
  a.download='hitfeel.json';a.click()
}

