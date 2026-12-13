const el=id=>document.getElementById(id)
const scenes=[...document.querySelectorAll('canvas')].map(c=>c.getContext('2d'))
const presets=[[92,10,48,28,62,34],[27,3,14,12,25,12],[155,17,92,39,92,54],[50,0,8,8,0,4]]
const menu=el('preset')
menu.lastElementChild.remove()
;[[124,56],[56,25],[170,95],[0,0]].forEach((pair,i)=>presets[i].push(...pair))
const families=[
  ['Bounce',[56,4,18,40,24,16,64,26]],
  ['Thunder',[130,16,65,20,78,45,165,40]],
  ['Comet',[70,6,44,15,50,58,72,98]],
  ['Glitter',[38,2,95,8,27,10,30,6]],
  ['Pulse',[83,1,5,18,0,20,176,0]],
  ['Arcade',[65,8,32,24,35,28,98,62]],
  ['Echo',[110,0,0,12,0,46,0,100]]
]
for(const [title,base] of families){
  const group=document.createElement('optgroup')
  group.label=title
  menu.append(group)
  ;['Soft','Medium','Strong','Max'].forEach((level,i)=>{
    group.append(new Option(title+' · '+level))
    presets.push(base.map(n=>Math.round(n*[.35,.55,.78,1][i])))
  })
}
const custom=new Option('Custom')
custom.disabled=true
menu.add(custom)
const specs=[['Hitstop',200,'ms'],['Camera shake',22,'px'],['Sparks',100,''],['Squash',44,'%'],['Flash',110,'ms'],['Recoil',60,'px'],['Shockwave',180,'px'],['Afterimage',100,'%']]
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const sliders=specs.map(([name,max,unit],i)=>{
  const label=document.createElement('label')
  label.innerHTML=name+'<output></output><input aria-label="'+name+'" type=range max='+max+'>'
  document.querySelector('article').append(label)
  const s=label.lastChild
  s.oninput=()=>{label.querySelector('output').value=s.value+' '+unit;el('preset').selectedIndex=presets.length}
  return s
})
const settings=()=>sliders.map(s=>+s.value)
function apply(v,index){
  sliders.forEach((s,i)=>{s.value=v[i];s.oninput()})
  el('preset').selectedIndex=index
}
const valid=v=>Array.isArray(v)&&v.length===8&&v.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=specs[i][1])
let baseline=null,portrait=null
function loadPreset(){
  const [tuned,pinned,extra]=location.hash.slice(1).split('~')
  const numbers=str=>str.split(',').map(n=>/^\d+$/.test(n)?Number(n):NaN)
  const values=numbers(tuned)
  const motion=values.length===9?values.pop():0
  if(values.length===6)values.push(0,0)
  const a=pinned===undefined?null:numbers(pinned)
  if(valid(values)&&[0,1,2].includes(motion)&&(!a||valid(a))&&extra===undefined){
    apply(values,presets.length)
    el('motion').selectedIndex=motion
    setBaseline(a)
  }else{
    el('motion').selectedIndex=0
    apply(presets[reduced?3:0],reduced?3:0)
    setBaseline(null)
    if(tuned)el('notice').textContent='Invalid link. Default preset loaded.'
  }
}
function setBaseline(v){
  baseline=v
  el('caption').textContent=v?'A / PINNED':'A / RAW'
  el('reset').hidden=!v
}
loadPreset()
window.onhashchange=loadPreset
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
  if(portrait){
    c.imageSmoothingEnabled=false
    c.drawImage(fx.bright?portrait.white:portrait.normal,-51,-72)
  }else sprite(['00000111111100000','00011333333311000','00134444333333100','01344333333333310','01333333333333310','13333313333133331','13333313333133331','13322333333332231','13333331111333331','12333333333333321','01222222222222210','00111111111111100'],-51,-72,
    fx.bright?['','#fff','#fff','#fff','#fff']:['','#10122b','#28b597','#81f5ae','#e4ffe2'])
  c.restore()
  const angle=[0,-.51,.56][el('motion').selectedIndex]
  function glove(t,alpha){
    if(t< -180 && alpha<1)return
    const x=t<0?Math.max(0,1+t/140)**3:Math.max(0,1-Math.max(0,t-v[0])/195)**2
    c.save()
    c.globalAlpha=alpha
    c.translate(246,148)
    c.rotate(angle)
    c.translate(-246+104*x,-148)
    rect(-245,146,306,23,'#a780ff')
    sprite(['00000111111000','00001444443110','00014333333331','11113333333331','12313333333331','12313331111110','12312213333310','11112222222100','00001111111000'],60,126,['','#130e29','#bd3353','#ff6359','#ffbea1'])
    c.restore()
  }
  if(v[7]&&ms<450)for(let j=4;j>0;j--)glove(ms-j*24,v[7]/100*(5-j)*.12)
  glove(ms,1)
  c.translate(246,148)
  if(fx.radius && fx.opacity){
    c.save()
    c.globalAlpha=fx.opacity
    c.strokeStyle='#fff9cf'
    c.lineWidth=1+6*fx.opacity
    c.beginPath()
    c.arc(0,0,fx.radius,0,Math.PI*2)
    c.stroke()
    c.restore()
  }
  fx.sparks.forEach(({x,y,angle,size},i)=>{
    c.save();c.translate(x,y);c.rotate(angle)
    rect(0,-2,28*size,5*size,['#fffada','#ff9856','#d6ff58'][i%3])
    c.restore()
  })
  c.restore()
}
function render(ms){
  draw(scenes[0],ms,baseline||[0,0,0,0,0,0,0,0])
  draw(scenes[1],ms,settings())
}
let loop=!reduced,once=false,held=-220,last=performance.now(),audio
function impact(){
  if(!audio||el('sound').ariaPressed!=='true')return
  const now=audio.currentTime
  for(const [pitch,length] of [[135,0.12+settings()[0]/1000],[880,.035]]){
    const osc=audio.createOscillator(),gain=audio.createGain()
    osc.frequency.setValueAtTime(pitch,now)
    osc.frequency.exponentialRampToValueAtTime(pitch*.24,now+length)
    gain.gain.setValueAtTime(.11,now)
    gain.gain.exponentialRampToValueAtTime(.0001,now+length)
    osc.connect(gain).connect(audio.destination)
    osc.start();osc.stop(now+length)
  }
}
el('sound').onclick=()=>{
  audio ||= new AudioContext()
  audio.resume()
  const on=el('sound').ariaPressed!=='true'
  el('sound').ariaPressed=String(on)
  el('sound').textContent=on?'Sound on':'Sound off'
  if(on)punch()
}
function punch(){held=-220;last=performance.now();once=!loop;status()}
function display(){
  render(held)
  el('time').value=Math.round(held)+' ms'
  el('timeline').value=held
}
function frame(now){
  if(loop||once){
    const old=held
    held+=Math.min(80,Math.max(0,now-last))*Number(el('speed').value)
    if(old<0&&held>=0)impact()
    if(held>=1330){
      held=-220
      once=false
      status()
    }
    display()
  }
  last=now
  requestAnimationFrame(frame)
}
function seek(t){
  loop=once=false
  held=Math.max(-220,Math.min(1330,t))
  status();display()
}
el('timeline').oninput=e=>seek(+e.target.value)
el('contact').onclick=()=>seek(0)
el('prev').onclick=()=>seek(held-1000/60)
el('next').onclick=()=>seek(held+1000/60)
sliders.forEach(s=>s.addEventListener('input',display))
el('motion').onchange=display
window.addEventListener('hashchange',display)
display()
requestAnimationFrame(frame)
el('preset').onchange=e=>{const i=e.target.selectedIndex;apply(presets[i],i);display()}
el('hit').onclick=punch
scenes.forEach(c=>c.canvas.onclick=punch)
window.onkeydown=e=>{if(e.code==='Space'&&e.target===document.body){e.preventDefault();punch()}}
function status(){el('play').textContent=loop||once?'Pause':'Play'}
status()
el('play').onclick=()=>{loop=!(loop||once);once=false;last=performance.now();status()}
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
el('share').onclick=()=>copy('share',location.href.split('#')[0]+'#'+[...settings(),el('motion').selectedIndex]+(baseline?'~'+baseline:''))
el('code').onclick=()=>copy('code',exportHit(settings(),el('lang').selectedIndex))
el('json').onclick=()=>{
  const a=document.createElement('a')
  a.href='data:application/json,'+encodeURIComponent(JSON.stringify({attack:el("motion").value,...(baseline?{baseline}:{}),...Object.fromEntries(specs.map(([name],i)=>[name,settings()[i]]))},null,2))
  a.download='hitfeel.json';a.click()
}
