// Sample a visual layer using real milliseconds since contact.
function feedback(ms, [stop, shake, count, squash, flash, recoil]){
  if(ms<0) return feedback(1000,[0,0,0,0,0,0])
  const t = Math.max(0, ms-stop)
  const weight = Math.max(0,1-t/300)**2
  const amplitude = shake*weight
  const scaleX = 1-squash/100*weight*Math.cos(t/45)
  const sparks = []
  for(let i=0;i<count && ms<480;i++){
    const a=i*2.39996
    const f=ms/480
    const r=12+(1-(1-f)**3)*(44+i*71%133)
    sparks.push({x:r*Math.cos(a),y:r*Math.sin(a)*.78+52*f*f,angle:a,size:1-f})
  }
  return {frozen:ms<stop,elapsed:t,dx:amplitude*Math.cos(ms*.18),
    dy:amplitude*Math.sin(ms*.23)*.65,scaleX,scaleY:1/scaleX,
    offset:recoil*weight,bright:ms<flash,sparks}
}

