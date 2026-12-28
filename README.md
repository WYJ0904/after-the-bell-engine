# 下课见 · After the Bell Engine 1.1.0

[完整游戏与源码](https://github.com/WYJ0904/game2) · [在线试玩](https://game.thewyj.uk/after-the-bell/) · [发行包](https://github.com/WYJ0904/after-the-bell-engine/releases) · [第三方说明](THIRD_PARTY_NOTICES.md)

这是《下课见》V1.0 G4 使用的三个独立 ES 模块。它们和 [G4 对应版本](https://github.com/WYJ0904/game2/tree/5d4c8c1c1738953ff307f8d64f5d1a36bf2d8cf8/engine) 逐字节相同。完整应用入口 `engine/app.js`、界面、游戏数据、素材和整体验收工具在 game2 仓库。两个项目分别编号，游戏存档内容版仍为 1.0.0。

## 在自己的项目里使用

使用 Node.js 22.12 或更高版本，在仓库根目录执行 `npm test`。没有需要安装的依赖、环境变量或编译步骤。把 `engine/` 放进静态站点，以 HTTP 服务运行页面并通过 ES 模块导入。

- 从 `engine/story.js` 导入 `createStory`。参照 [测试](tests/story.test.js)、[样例](sample.json) 和 [契约](contract.json) 组合场景，处理选项、回退和结局。
- `engine/storage.js` 在浏览器中通过 `openLibrary` 读写同源 localStorage。旧设置会补齐音乐、配音、环境和音效四路音量。不同作品请隔离存储来源或修改键前缀。
- `engine/illustrations.js` 按场景和行号预加载镜头。由 1.0.0 升级时把 `sprite` 转为 `actors: [{src: path}]`，入场图使用 `shot.introPath`。路径格式与加载示例见 [G4 测试](tests/g4.test.js)。

## 许可与维护

Original software by WYJ0904 — [https://www.thewyj.uk](https://www.thewyj.uk)

从 1.1.0 起，原创代码及本仓库随附的程序示例按 [AGPL-3.0-only](LICENSE) 发布。[NOTICE](NOTICE) 说明第 7(b) 条署名和第 7(c) 条来源要求。允许商用、修改和再分发，无需另付授权费。遵守[对应源代码义务](ATTRIBUTION.md)，包括第 13 条适用的网络交互场景。已获 [1.0.0 的 MIT 授权](LICENSE-MIT-v1.0.0) 继续有效。

[贡献指南](CONTRIBUTING.md) · [安全报告](SECURITY.md)
