function exportHit(values,lang){
  const [stop,shake,count,squash,flash,recoil,wave,trail]=values
  if(lang===0)return feedback.toString()+'\nconst sampleHit = ms => feedback(ms,['+values+']);'
  if(lang===1)return `// Hitfeel.cs | Pass milliseconds since impact. Distances in pixels, Y down.
using System;
public static class Hitfeel {
    public struct Frame {
        public double elapsed, dx, dy, scaleX, scaleY, offset, radius, opacity, trail;
        public bool frozen, bright;
        public int sparks;
    }
    public static Frame Sample(double ms) {
        if (ms < 0) return new Frame { scaleX=1, scaleY=1 };
        double t = Math.Max(0, ms-${stop});
        double w = Math.Pow(Math.Max(0,1-t/300),2);
        double x = 1-${squash}*.01*w*Math.Cos(t/45);
        double fade = Math.Max(0,1-ms/270);
        return new Frame {
            elapsed=t, frozen=ms<${stop}, bright=ms<${flash},
            dx=${shake}*w*Math.Cos(ms*.18), dy=${shake}*w*Math.Sin(ms*.23)*.65,
            scaleX=x, scaleY=1/x, offset=${recoil}*w, sparks=ms<480?${count}:0,
            radius=${wave}*(1-fade*fade*fade), opacity=fade, trail=${trail}*.01
        };
    }
    public static (double x,double y,double angle,double size) Spark(int i,double ms) {
        double a=i*2.39996, f=ms/480;
        double r=12+(1-Math.Pow(1-f,3))*(44+i*71%133);
        return (r*Math.Cos(a),r*Math.Sin(a)*.78+52*f*f,a,1-f);
    }
}`
  return `extends RefCounted
# Hitfeel.gd | Pass milliseconds since impact.
static func sample_hit(ms: float) -> Dictionary:
    if ms < 0:
        var idle := sample_hit(1000.0)
        idle.elapsed = 0.0
        idle.radius = 0.0
        idle.trail = 0.0
        return idle
    var t := maxf(0.0, ms - ${stop})
    var w := pow(maxf(0.0, 1.0 - t / 300.0), 2)
    var x := 1.0 - ${squash} * 0.01 * w * cos(t / 45.0)
    var fade := maxf(0.0, 1.0 - ms / 270.0)
    var sparks := []
    if ms < 480:
        for i in range(${count}):
            var a := float(i) * 2.39996
            var f := ms / 480.0
            var r := 12.0 + (1.0 - pow(1.0-f,3)) * (44 + i*71%133)
            sparks.append({"x":r*cos(a), "y":r*sin(a)*0.78+52*f*f, "angle":a, "size":1.0-f})
    return {
        "elapsed":t, "frozen":ms<${stop}, "bright":ms<${flash},
        "dx":${shake}*w*cos(ms*0.18), "dy":${shake}*w*sin(ms*0.23)*0.65,
        "scaleX":x, "scaleY":1.0/x, "offset":${recoil}*w,
        "radius":${wave}*(1.0-fade*fade*fade), "opacity":fade,
        "trail":${trail}*0.01, "sparks":sparks
    }`
}
