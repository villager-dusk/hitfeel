# Hitfeel ✦

**How much does 92 ms of hitstop change a punch?** Compare the same animation side by side, tune six controls and take the math into your game.

[**Play in your browser →**](https://villager-dusk.github.io/hitfeel/) · [Try Supernova](https://villager-dusk.github.io/hitfeel/#155,17,92,39,92,54) · [中文说明](README.zh-CN.md)

[![Raw and tuned pixel punches playing together](demo.gif)](https://villager-dusk.github.io/hitfeel/)

## Try a 30-second experiment

1. Select Heavy punch. Pause autoplay and tap either scene for one replay.
2. Set hitstop to zero. Replay, then bring it back to 92 ms. Watch when the glove pulls away.
3. Turn shake and flash down to zero to isolate the silhouette change. Copy the preset link to share your result.

Motion and brief flashes are enabled by default. Reduced-motion browsers start paused with the low-motion preset unless a shared preset is supplied.

## Use it in your game

Copy JavaScript gives you a standalone sampler. Paste it above this example in your render function's script. Call drawImpact every frame with the contact timestamp from performance.now().

~~~js
function drawImpact(ctx, contactTime, drawTarget) {
  const f = sampleHit(performance.now() - contactTime)
  ctx.save()
  ctx.translate(f.dx, f.dy) // camera shake in pixels
  ctx.translate(f.offset, 0) // target origin at the feet
  ctx.scale(f.scaleX, f.scaleY)
  drawTarget(f.bright, f.elapsed)
  ctx.restore()
}
~~~

Use f.elapsed for the local animation clock, f.frozen for the hold and f.sparks for particles relative to contact (x/y in pixels, angle in radians, size from 1 to 0). Keep physics on its own clock. Art and rendering stay in your game.

## Run offline

Download the repository and open index.html. No install, build, account or API key. Use the hosted version for public links. JSON stores the six slider values for your own tools.

## Contribute

[Share a preset](https://github.com/villager-dusk/hitfeel/issues/new) with a link, a name and what the hit should feel like. Engine integrations with runnable examples are welcome.

MIT · Original canvas sprites
