const notifyUser=text=>{el('notice').textContent=text}
el('pin').onclick=()=>{
  setBaseline(settings())
  display()
  notifyUser('A locked. Change B to compare.')
}
el('reset').onclick=()=>{
  setBaseline(null)
  display()
  notifyUser('')
}

function fileControl(button,input,handler){
  el(button).onclick=()=>el(input).click()
  el(input).onchange=async e=>{
    const file=e.target.files[0]
    e.target.value=''
    if(!file)return
    try{await handler(file)}
    catch{notifyUser('Could not load file. Check format and size.')}
  }
}

fileControl('load','jsonFile',async file=>{
  if(file.size>65536)throw Error()
  const data=JSON.parse(await file.text())
  const v=specs.map(([key],i)=>i>=6 && !(key in data)?0:data[key])
  const attack=data.attack===undefined?'Punch':data.attack
  const a=data.baseline??null
  if(!valid(v)||(a!==null&&!valid(a))||![...el('motion').options].some(o=>o.value===attack)){
    notifyUser('Invalid preset. Your settings were kept.')
    return
  }
  apply(v,presets.length)
  el('motion').value=attack
  setBaseline(a)
  display()
  notifyUser('Preset loaded.')
})

fileControl('target','imageFile',async file=>{
  if(file.size>8388608||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error()
  const bitmap=await createImageBitmap(file)
  try{
    const normal=document.createElement('canvas')
    normal.width=102
    normal.height=72
    const c=normal.getContext('2d')
    const factor=Math.min(102/bitmap.width,72/bitmap.height)
    const w=Math.max(1,Math.round(bitmap.width*factor))
    const h=Math.max(1,Math.round(bitmap.height*factor))
    c.imageSmoothingEnabled=factor<1
    c.drawImage(bitmap,0,72-h,w,h)
    const white=normal.cloneNode()
    const mask=white.getContext('2d')
    mask.drawImage(normal,0,0)
    mask.globalCompositeOperation='source-in'
    mask.fillStyle='white'
    mask.fillRect(0,0,102,72)
    portrait={normal,white}
    el('clearSprite').hidden=false
    notifyUser('Local sprite. Only frame exports include it.')
    display()
  }finally{bitmap.close()}
})
el('clearSprite').onclick=()=>{
  portrait=null
  el('clearSprite').hidden=true
  notifyUser('')
  display()
}

el('png').onclick=()=>{
  const sheet=document.createElement('canvas')
  sheet.width=1968
  sheet.height=650
  const ctx=sheet.getContext('2d')
  ctx.scale(2,2)
  ctx.imageSmoothingEnabled=false
  ctx.fillStyle='#101016'
  ctx.fillRect(0,0,984,325)
  ctx.font='bold 16px monospace'
  scenes.forEach((scene,i)=>{
    const x=8+i*488
    ctx.fillStyle=i?'#ceff56':'#fff'
    ctx.fillText(i?'B / TUNED':el('caption').textContent,x,26)
    ctx.drawImage(scene.canvas,x,38)
    ctx.font='bold 16px monospace'
  })
  ctx.fillText('Hitfeel   /   '+el('motion').value+'   /   '+Math.round(held)+' ms',8,306)
  ctx.textAlign='right'
  ctx.fillText('villager-dusk.github.io/hitfeel',976,306)
  const link=document.createElement('a')
  link.href=sheet.toDataURL()
  link.download='hitfeel-'+Math.round(held)+'ms.png'
  link.click()
}
