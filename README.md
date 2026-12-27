# 下课见 · After the Bell Engine 1.0.0

互动小说《下课见》的分支、回退和本地存档核心。

Branching story and local save modules for After the Bell.

[官网](https://www.thewyj.uk/) · [GitHub](https://github.com/WYJ0904/after-the-bell-engine) · [MIT](LICENSE) · [第三方致谢](THIRD_PARTY_NOTICES.md)

## 使用与验证

Node.js 22.12+。运行 `node --test tests/story.test.js`。引擎是原生 ES 模块，无需打包。将 engine 目录部署到自有静态站，在页面内导入 engine/story.js 的 createStory，参数见测试。用 sample.json 和 contract.json 了解场景与选项格式。storage.js 使用浏览器本地存储，illustrations.js 需要自行提供有权使用的图片清单。仅提供核心模块与测试样例，不含完整剧情、界面、图片或音频。

## 维护

当前公开源码按需维护。请先阅读 [贡献说明](CONTRIBUTING.md)，安全问题请[私下报告](SECURITY.md)。
