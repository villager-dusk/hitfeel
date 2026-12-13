# Hitfeel 游戏打击感实验室

[直接体验](https://villager-dusk.github.io/hitfeel/) · [重击预设](https://villager-dusk.github.io/hitfeel/#92,10,48,28,62,34) · [English](README.md)

![同一次出拳的原始版和调校版](demo.gif)

[对比重击和超新星](https://villager-dusk.github.io/hitfeel/#155,17,92,39,92,54,170,95,0~92,10,48,28,62,34,124,56)。点 Contact 后前进四帧，观察两边的闪白和火花。点 Pin B as A 把当前参数固定到左侧，右侧可以继续调整，Reset A 恢复原始动作。左右共用同一种攻击动作。

分享链接和 JSON 会保留两组参数。Load JSON 兼容旧版六参数文件。代码导出使用 B 栏。Add sprite 可载入不超过 8 MiB 的 PNG、JPEG 或 WebP 单帧图片，建议先裁掉透明留白。图片只在本机处理，不进入链接和 JSON。Save frame 导出 1968 × 650 的双栏 PNG，其中包含本地角色图片。

可选直拳、上勾拳和下砸，搭配 32 套预设。Contact 定位命中瞬间，±1f 每次移动 1/60 秒。拖动时间轴可查看任意时刻，支持 0.1 至 1 倍速，音效默认关闭。

按空格或点画面出拳。A 保留原始动作，B 显示调参结果。点 Pause 暂停循环后，可单次重放。默认有震屏和短暂闪光，对动态效果敏感时可选择 Low motion。

| 参数 | 作用 |
| --- | --- |
| Hitstop | 命中后动作停顿的毫秒数 |
| Camera shake | 镜头震动幅度，单位为像素 |
| Sparks | 火花数量 |
| Squash | 目标横向压缩百分比 |
| Flash | 目标变白的毫秒数 |
| Recoil | 目标视觉后移的像素数 |
| Shockwave | 冲击波最大半径，单位为像素 |
| Afterimage | 残影强度百分比 |

先把 Hitstop 从 92 调到 0，观察拳套收回的时机。再关闭震屏和闪白，单看形变带来的差异。

在官网点 Copy preset link 分享参数。Save JSON 保存数值。选择 JavaScript、Unity C# 或 Godot 4 后点 Copy code 复制反馈采样函数，逐帧传入命中后经过的毫秒数即可获取镜头偏移、局部动画时间、形变和粒子等数据。[接入示例](README.md#use-it-in-your-game)使用 Canvas，动作、音效、精灵和绘制逻辑由自己的项目提供。Godot 4.3 和 .NET 已运行采样测试，尚未在 Unity 场景验证。

下载仓库后双击 index.html 即可离线使用。欢迎[提交预设](https://github.com/villager-dusk/hitfeel/issues/new)，附上名称、参数链接和希望表现的手感。

MIT 许可。
