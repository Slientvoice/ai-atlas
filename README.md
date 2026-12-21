# AI技术与合规全景 · AI Atlas

沿着七个技术层理解 AI 系统，通过合同案例和模型谱系核对数据使用权限、模型许可与输出依据。

[在线访问](https://slientvoice.github.io/ai-atlas/) · [资料与版本](https://slientvoice.github.io/ai-atlas/progress.html) · [版本记录](CHANGELOG.md)

站点主线版本 **v0.37 · 2026-11-26**。入门九站与蓝图核心及新增前沿模块可展开查看来源、适用条件和纠错入口。模型谱系和工业现场各自标注盘点日期。

- **首页全景**提供七层地图和合同案例两条入门路线。工程蓝图、工业现场和模型门派谱系各有三个直达示例，可按问题找实验、按任务查工具、按选型需求查看模型档案。工程关系图与模型剖面支持在首页展开。
- **工程蓝图**：七平面、49 模块与 49 个交互实验，逐层解释计算、训练、模型、推理和系统。v0.37 新增 AI 供应链安全与内容溯源、条件记忆与稀疏路由、循环深度隐式推理、Agent 沙箱与权限隔离四项前沿模块与实验，相关表述可展开查看一手来源与教学边界。
- **工业现场**：六工位与开发工作台共 44 个条目、95 个条目来源链接。现场 v5，盘点基准日 2026-12-07。覆盖算力与异构硬件、文档解析与 PII 清洗、标注与训练、权重与供应链验签、云端 MaaS 托管、AI 网关、推理引擎、向量库、运行时护栏、业务自动化、多模态生成栈及桌面 / 自托管客户端，支持实时检索、维度筛选与选择性合规 / 许可提示。
- **模型门派谱系**：14 个家族，附模型卡、许可与服务条款出处。谱系 v10，全表盘点基准日 2026-12-21。同步 Mistral 5 `Flash / Nano`（含 `$1B` 集团年营收门槛覆盖非 MaaS 生产自用与 KYC 网安计划）、Google `Gemini Helium / Titanium（Fairwind Beacon）/ Decision 2`、Meta `Muse Glimmer 1.5`（Apache 2.0）与 `Muse Video 2 / Image 2`、OpenAI `GPT-Live-1.2`、DeepSeek `V4.1-Flash-1214`、Kimi 登陆 GitHub Copilot 及美四州总检察长联合诉讼等最新迭代与条款横评。
- **索引地图与入门旅程**：七层 28 个基础节点，以及跟随一句请求理解全链路的叙事入口。
- **统一导航**：各页常驻后退、前进、返回首页和页面目录；站内链接在当前标签页打开，直接访问子页面也能回首页。

各页的合规观察涵盖数据使用、模型许可和应用部署，具体适用需结合主体与业务场景判断；实验与图示分别标明真算法、教学简化和示意数据的边界。

## 本地运行

站点发布物仍为纯静态 HTML/CSS/JS，无后端。首页使用 React + Vite，源码已随仓库保存；其余内容页直接维护 HTML。

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run check:links
npm run check:reviews
python3 -m http.server 8767 --bind 127.0.0.1
```

构建会更新根目录 `index.html`、首页散列资源，并同步静态页导航。

- [关于项目](PROJECT.md)
- [本地构建与预览](DEPLOY.md)
- [v0.36.1 更新](docs/release-v0.36.1.md)
- [来源与教学边界](docs/content-review.md)
- [页面导航](docs/navigation.md)
- [首页图示](docs/home-visuals.md)

早期内容由项目作者与 Claude 结对起草，后续由作者持续主导，并结合 AI 工具研究、实现与校验。
