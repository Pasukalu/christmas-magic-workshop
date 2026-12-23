# 圣诞魔法工坊 · Christmas Magic Workshop

[进入官网，聆听五首游戏原声并领取纪念车票](https://pasukalu.github.io/christmas-magic-workshop/)

North Window Studio 出品的 PICO 混合现实游戏。本仓库提供官网和独立雪村模块。[完整游戏源码、构建指南与测试请访问 ChristmasMagicWorkshop-PICO](https://github.com/Pasukalu/ChristmasMagicWorkshop-PICO)。

## 网站
在 docs 下运行支持 HTTP Range 的静态服务器，或直接部署 GitHub Pages。页面使用原生 HTML、CSS、JavaScript 和 Canvas。首页主视觉为 AI 生成的宣传插画，游戏演示为模拟器录制，点击后加载。演示期间会暂停原声，关闭后恢复。五首曲目共 06:12，在线版本为 256 kbps MP3。纪念票由浏览器本地绘制。

## 雪村逻辑
village 是独立 Kotlin/JVM 模块，包含雪村地图存取、摆件碰撞、闭环轨道采样、列车转向、首圈事件和 11 项 JUnit 测试。使用 JDK 17 或 21 和 Gradle 8.10，在 village 目录执行 gradle test。

## 授权
MIT 许可仅覆盖程序代码和测试。音乐、封面、游戏画面、文字、波形数据和品牌标识保留所有权利。未经许可请勿转载或再发行这些素材。

