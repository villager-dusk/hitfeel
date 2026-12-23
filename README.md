# Hitfeel ✦

**How much does 92 ms of hitstop change a punch?** Compare the same animation side by side, tune eight controls and take the math into your game.

[**Play in your browser →**](https://villager-dusk.github.io/hitfeel/) · [Try Supernova](https://villager-dusk.github.io/hitfeel/#155,17,92,39,92,54) · [中文说明](README.zh-CN.md)

[![Raw and tuned pixel punches playing together](demo.gif)](https://villager-dusk.github.io/hitfeel/)

## Try a 30-second experiment

1. Select Heavy punch. Pause autoplay and tap either scene for one replay.
2. Set hitstop to zero. Replay, then bring it back to 92 ms. Watch when the glove pulls away.
3. Turn shake and flash down to zero to isolate the silhouette change. Copy the preset link to share your result.

Motion and brief flashes are enabled by default. Reduced-motion browsers start paused with the low-motion preset unless a shared preset is supplied.

## Compare two builds

[Open Heavy punch vs Supernova](https://villager-dusk.github.io/hitfeel/#155,17,92,39,92,54,170,95,0~92,10,48,28,62,34,124,56). Press Contact, then step forward four frames. To try your own pair, tune B and choose Pin B as A. Change B while A keeps its settings. Reset A restores raw playback.

- Copy preset link and Save JSON preserve both sets and the shared attack. Load JSON also accepts older six-slider files. Code export uses B.
- Add sprite loads a single PNG, JPEG or WebP up to 8 MiB into both scenes locally. Trim transparent margins first. Images are excluded from URLs and JSON.
- Save frame downloads a 1968 × 650 PNG of both scenes including the local sprite. Pause first to capture a specific instant.

## Inspect the impact

Pick Punch, Uppercut or Smash and one of 32 presets. Contact freezes the impact. Step by 1/60 s or scrub the timeline. Playback ranges from 0.1× to 1×. Sound is opt-in. Shockwave sets ring radius in pixels and Afterimage sets trail strength. Links preserve the attack and sliders. Older six-value links disable both new effects.

## Engine exports

- Unity C# — save as Hitfeel.cs and call `Hitfeel.Sample(ms)`. Loop over indices below the returned sparks count using `Hitfeel.Spark(i, ms)`. Convert pixels to world units and invert Y for Y-up scenes. Tested in .NET, not inside Unity.
- Godot 4 — save as Hitfeel.gd and call `preload("res://Hitfeel.gd").sample_hit(ms)`. The dictionary includes a sparks array. Tested in Godot 4.3.
- All exports sample feedback only. Use radius and opacity to draw the ring, and trail as the strength for previous poses. Supply your own animation, rendering and audio.

## Use it in your game

Select JavaScript and choose Copy code. This gives you a standalone sampler. Paste it above this example in your render function's script. Call drawImpact every frame with the contact timestamp from performance.now().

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

Download the repository and open index.html. No install, build, account or API key. Use the hosted version for public links. JSON stores the eight slider values and attack name for your own tools.

## Contribute

[Share a preset](https://github.com/villager-dusk/hitfeel/issues/new) with a link, a name and what the hit should feel like. Engine integrations with runnable examples are welcome.

For a timing bug, share the preset JSON, browser, attack and frame where the two previews diverge. For export changes, compare the same elapsed time in the browser and target engine, including the start and end of hitstop.

## Implementation history

- [2026-12-13 · c72bcea](https://github.com/villager-dusk/hitfeel/commit/c72bceac0eeaa912348e9779c05f13b997d3b399) · [Animation sampling](feel.js) controls the local clock.
- [Engine samplers](https://github.com/villager-dusk/hitfeel/commit/c72bceac0eeaa912348e9779c05f13b997d3b399) and [pinned comparisons](https://github.com/villager-dusk/hitfeel/commit/34c286092b781e9c56e69377400652fb64bed2c8) let you compare the same attack across settings.

[MIT](LICENSE) · Original canvas sprites
