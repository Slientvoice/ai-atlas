# 版本记录

## 模型门派谱系 v10 · 2026-12-21

- **全表 14 家刷新（盘点基准日 2026-12-21）**：基于官方发布页、许可证原文与司法公告同步 12 月中下旬核心模型迭代、许可证门槛升级与跨厂商治理动态。
- **Mistral 5 换代与「一厂五证」（12-17）**：新增 `Mistral 5 Flash`（422B/24B）与 `Mistral 5 Nano`（95B/6.7B，单卡 H100/H200，与 NVIDIA Nemotron Coalition 联合预训练，1M/256K）及 KYC 网安计划；逐条收录新版 `Mistral 5 Ecosystem Open-Weight License` 原文（Sec.2 除限制 MaaS 外，新增**集团连续 12 个月总营收超 `$1B` 即须另签商业协议，覆盖非 MaaS 内部生产自用**；Sec.3 仅豁免临时内部测试/评测或官方服务调用），并增补至 §3 限制性许可横向对照表。
- **Google 三连发与 Argon 下线（12-15 至 12-18）**：同步 `Gemini Decision 2`（12-15，原生多模态决策模型、`$0` 输出计费）、`Gemini Titanium`（12-16，前沿网安防御旗舰及 `Fairwind Beacon` 严审层级，替代 `3.8 Flash Cyber`）、`Gemini Helium`（12-18，1M 窗口、五档思考含 `minimal`、高吞吐并行子代理，`$1.50/$7.50`），并将 `gemini-4-argon` 更新为 12-15 已下线路由至 Carbon 状态。
- **Meta 与 OpenAI 多模态/端侧更新（12-16 至 12-18）**：Meta 补入闭源音视频/生图旗舰 `Muse Video 2 / Image 2`（12-16）并将端侧纯 Apache 2.0 权重升级至 `Muse Glimmer 1.5`（12-18，30B Dense，1M+ 窗口，4-bit 约 22GiB 含 KV，开源 `muse-inference`）；OpenAI 补入全双工实时视频 `GPT-Live-1.2`（12-18）并更新近期模型退役窗口。
- **Anthropic 研发限制争议与社区反制许可（12-18 至 12-20）**：补入 Anthropic 12-18 宣布下一代 Opus 默认拦截全部外部 LLM 预训练研究（含自 Fable 5.2 起的训练期增速限制，且明言豁免内部研发模型）及官方理由，同步收录由此触发的 `#DeClaude` 社区抵制与两类反制样本——非 OSI 定制排他许可 **`MIT + NO CLAUDE`（`MITNC-1.0 / LicenseRef-MITNC-1.0`）** 与网络层封锁规则 **`robotic`**（Linux `nftables` / Cloudflare WAF），并在 §3 雷区 02 与 §4 AI BOM 台账中补全其 OSI OSD §5 非开源定性、无溯及力、EU DSM Art. 4(3) TDM 保留与企业白名单拦截分析。
- **跨厂商司法与生态同步**：客观记录 12-16 美国罗德岛、肯塔基、新墨西哥、新罕布什尔四州总检察长联合提起的联邦安全诉讼（以异常危险活动/公共妨害/严格责任等诉因点名 5 家美系及 4 家中系厂商，同步对美系 5 家申请初步禁令，目前均尚待法院裁定）；同步 `Kimi K3.1 Pro`（12-15 登陆 GitHub Copilot）、`DeepSeek-V4.1-Flash-1214`（12-15 登陆阿里云百炼国际站）与 `Grok Build` Android 端（12-17），确认 `MiniMax M4` 与 `GLM-5.4` 权重及许可截至 12-21 仍待释放。
- **全站同步**：更新首页页脚版本号（`谱系 v9` → `谱系 v10`）及构建产物、`progress.html`、`README.md` 与 `CHANGELOG.md`。

## 模型门派谱系 v9 · 2026-12-14

- **全表 14 家统一校对（盘点基准日 2026-12-14）**：恢复全站跨厂商中立尺度与统一档案结构，去除单厂商顶部专题导流与倾斜表述，同时保留窄屏矩阵按家族逐项展开的阅读优化。
- **DeepSeek 1214 迭代同步**：更新至 12-14 发布的 `DeepSeek-V4.1-Flash-1214`（继续维持纯 MIT 权重，同步上架 Hugging Face / ModelScope / Cloudflare Workers AI），记录官方首次披露英伟达 GPU 与华为昇腾 950DT 联合训练、并行工具调用（Responses API 固定开启）、`deepseek-flash` 原地切换且峰谷单价不变、仅供参考的 `chat_template.jinja`（以 `encoding.py` 为准）、以及桌面电脑操作（CUA）在 macOS/Windows 下的录屏/辅助功能权限、无人值守 `allow` 风险与目标应用自动化条款边界。
- **OpenAI 档案中立校对**：同步 12-11 发布的 `GPT-6.3 Astra`（原生音频、工具回看视频、24h Beta 持续推理、同步登陆 Amazon Bedrock 及与 `GPT-6.2 Sol` 的 1.05M 窗口与价档对照），并补全其官方系统卡「过度坚持」回归（`Respecting Warnings` 17.4%→29.3%、`AgentReplay` 12.3%→30.3%）、Files API 原片单独留存、Service Terms 对 Beta 服务的赔偿除外、无第三方受益人限制，以及 NYT 诉案「2025-09-26 无限期保全令终止 + 2026-01-05 维持交出 2000 万去标识日志」的完整司法事实。
- **同步其余门派 12 月第二周更新**：
  - **Anthropic**：补录 12-08 使用政策更新及全客户（含安全验证成员）密码分析（cryptanalysis）实时护栏、12-11 RSP 3.4 风险更新与个人套餐移除旧版 Sonnet 4.6。
  - **Google**：补录 `Nano Banana 3`（12-08）、`Gemini Transcribe 1 / Live 1`（12-10）、Workspace `Gemini Minis`（12-09），提示 `gemini-4-argon` 12-15 下线路由。
  - **Meta**：更新至 `Muse Ember 1.1`（12-07/08，较 1.0 降价 30%、支持音视频输入）。
  - **月之暗面（Kimi）**：补录 12-08 英国 AI 安全研究所（UK AISI）开放权重网安靶场报告（三处模拟网络中与闭源 `Claude Mythos 5` 表现相当）。
  - **MiniMax / 智谱 / Amazon**：核实截至 12-14 `MiniMax M4`（12-08 发表论文 `arXiv:2612.11484`，12-13 M Plan 接入自托管 DeepSeek-V4.1-Flash）与 `GLM-5.4` 权重及许可仍待释放，补充 Bedrock 上架第三方旗舰的赔偿区分。
- **条文排雷库与尽调框架复衡**：恢复六大雷区（雷区 04/05/06）与选型核对卡片、快检清单的跨厂商等距口径与一手来源。

## 首页导览 · 2026-12-13

- 七层图与目录联动，可直接进入对应技术层。首屏增加合同案例入口，窄屏增加三本参考书的快捷入口。
- 工程蓝图、工业现场、模型门派谱系各给出三个可以直接打开的示例。工业现场和模型门派谱系的底栏各保留一个整行入口，直接打开相应页面。栏目版本集中在页脚。
- 六个跨页入口增加局部线条动画，首次可见时播放一次，支持悬停和键盘聚焦重播。开启减少动态效果后显示静态图形。
- 工程图示展开时自动定位，单列时紧跟工程蓝图卡片。模型剖面的五个步骤分别链接到对应实验。收起或在预览内按 Esc 可回到原按钮。

## 首页改版 · 2026-12-08

- **三大参考书主舞台**：在保留顶部导航、流体画布与 `_>o` 粒子氛围的前提下，将「工程蓝图（v0.37 · 49 实验）」「工业现场（v5 · 44 条目）」「模型门派谱系（v8 · 14 家族）」并列为主舞台三张核心活页，让工具词典直接可见而不再藏于页脚。
- **工程图示按需展开**：首页默认收起系统关系图与模型剖面，点击「工程蓝图」卡片内的「预览关系图与剖面」可就地展开全宽交互图示，兼顾首屏节奏与完整功能。
- **合同入门独立成段并精简页尾**：将「从一个合同开始」设为独立横幅（附合同节选与九站直达目录），移除原底部「项目合规核对」区块，页脚直接落于动态背景之上。
- **配套文档同步**：更新 `README.md`、`docs/home-visuals.md`、`progress.html` 与 `CHANGELOG.md`。

## 模型门派谱系 v8 · 2026-12-07

- **家族矩阵扩至 14 家（6 美 · 1 欧 · 7 中，盘点基准日 2026-12-07）**：新增 **Amazon（Ergo / Nova）**（12-01 AWS re:Invent 发布 1.1T/55B 开放权重 `Amazon Ergo`，纳入 `$20M` 集团毛收 MaaS 闸门、禁止逆向重构训练数据、Exhibit A EU AI Act 条款及 Bedrock Nova 无上限赔偿 vs 自托管无盾对照）。
- **既有门派 12 月核心迭代与过时表述纠偏**：
  - **MiniMax**：升级至 `MiniMax M4`（12-03 发布 2.74T/66B 原生多模态 MoE API，提示权重与 `LICENSE` 暂未公开）。
  - **阿里 Qwen**：补入首款 Qwen4 开源权重 `Qwen4-35B-A3B`（12-03/04，标准 Apache 2.0，35B/3B MoE + 20B 主机内存 n-gram 表）。
  - **智谱 GLM × Mistral AI**：同步 `GLM-5.4` 12-02 开放公有 API 并首日登陆欧盟 Mistral Cloud（权重待放），以及 Mistral `Vibe Work`、`Crashtral` 与 `codestral-2508` 12-31 停服。
  - **OpenAI × SpaceXSI（Grok）**：更正 Cursor 断供旧表述，同步 12-02 双方达成新协议恢复 Grok Build（原 Cursor）内 GPT-6 模型供应及 GPT-5.6 / 旧语音退役窗口。
  - **DeepSeek**：补录 11-26 Concordia AI 独立系统性风险评估（裸权重抗越狱依赖服务端护栏，跨链 `工业现场 #t-guardrails`）、12-03 三级前沿风险框架发布后次日撤回信号及昇腾推理代码开源。
  - **Google / Meta / 字节**：补入 `Gemini 4 Hydrogen`、`Gemini 4 Live / Live Translate` 及 `Argon` 12-15 下线路由、`Meta Muse Ember` 与 `字节 Seed Audio 1.5`。
- **全站同步**：更新首页入口（13 → 14 个家族）、`progress.html`、`README.md` 与 `CHANGELOG.md`。

## 工业现场 v5 · 2026-12-07

- **工业现场 v5（盘点基准日 2026-12-07）**：由 33 条目扩编至 **44 条目、95 个官方来源链接**，覆盖蓝图 36 个模块。
  - **新增 11 项高频工程与业务条目**：异构与国产算力栈（昇腾 CANN · TorchNPU / Google Cloud TPU）、文档解析与网页抓取（Docling / MinerU / Unstructured / Firecrawl）、语料清洗与 PII 脱敏（Microsoft Presidio / NeMo Curator / Data-Juicer）、数据标注与偏好反馈（Label Studio / Argilla）、云端模型托管平台（Bedrock / Microsoft Foundry / Vertex AI / 阿里云百炼 / 火山方舟）、AI 网关与多模型路由（LiteLLM / OpenRouter / Cloudflare AI Gateway）、向量数据库与混合检索（Milvus / Qdrant / pgvector / Elasticsearch）、运行时输入输出护栏（NeMo Guardrails / Llama Guard / 云端内容安全 API）、业务自动化与低代码流（n8n / Coze / Copilot Studio / 飞书·钉钉 AI 工作流）、图像 / 视频与语音工具栈（ComfyUI / Diffusers / Whisper / CosyVoice）、桌面与自托管对话客户端（Open WebUI / Cherry Studio）。
  - **参考词典体验与一致性整理**：新增实时关键词检索栏与 5 组维度筛选（跳转隐藏条目时自动重置筛选并定位高亮）；生产线 SVG 清晰区分「自训与权重准备（ST.00–02）」与「企业常见应用接入路径（ST.03–04 + ST.QC）」；以客观「按项目形态速查」替换原有路由；在 27 个涉及真实许可差异、数据流转、权限隔离或影子 AI 风险的条目上选择性标注 `--seal`「合规 / 许可提示」，纯底层算子与评测工具保持技术说明；统一全页标点与开源许可标注，补齐 `#t-transformers` `trust_remote_code=True` 风险与 `#t-agent-sdk` 年份。
- **配套文档同步**：更新 `progress.html`、`README.md` 与 `CHANGELOG.md`。

## v0.37 · 2026-11-26

- **工程蓝图 v0.37**：增至 49 个模块与 49 个浏览器本地交互实验，全景 SVG 增补 4 枚跳转芯片；新增「AI 供应链安全与内容溯源（`#mod-supply`）」「条件记忆与极长上下文稀疏路由（`#mod-cmem`）」「循环深度与隐式潜空间推理（`#mod-loop`）」「Agent 沙箱、权限隔离与轨迹审计（`#mod-sandbox`）」，并补充纯函数估算模型、单元测试及 8 项一手原始来源（`assets/content-review.json` 蓝图来源记录由 10 项增至 14 项）。
- **工业现场 v4（盘点基准日 2026-11-26）**：增至 33 个条目与 61 个官方来源链接，生产线 SVG 扩至四行；新增 `ModelScan / C2PA SDK（c2pa-rs）`、`E2B / Firecracker / Modal（Agent 沙箱）`、`Promptfoo / PyRIT / garak（安全红队）`，并集中核对主流开源工具的许可与维护状态边界（Langfuse `ee/`、Daytona 主仓归档与 AGPL-3.0、Promptfoo 并入 OpenAI 后维持 MIT 等）。
- **全站同步**：更新首页实验数（45 → 49）与工程关系图各平面计数、模型谱系跨页锚点、`资料与版本`时间线及项目文档。

## 模型门派谱系 v7 · 2026-11-24

- 家族矩阵增至 13 家，新增 Mistral AI 和 MiniMax，并提供开放度阶梯、条款对照与上线核对清单。

## 技术活页 · 2026-11-19

- 工业现场 v3 补充推理服务压测、Agent 沙箱与会话服务的部署边界、OpenTelemetry 内容采集和 Inspect AI 任务评测。
- 模型门派谱系 v6 更新 GPT-6.2、Claude Fable 5.2、Gemini 4 Carbon / Neon、Qwen4-Max 与混元 Hy4 系列，补录 Kimi K3.1 Pro 权重和逐型号许可，并复核 Meta 托管 API。

## v0.36.2 · 2026-10-28

- 移除工程蓝图页首的“架构快照”更新提示，简化进入正文前的信息。
- 同步页面版本、项目说明与时间线。

## v0.36.1 · 2026-10-27

- 统一公开页面的来源与阅读说明，保留资料出处、查阅日期、教学边界与纠错入口。
- 来源与教学边界见 [v0.36.1 记录](docs/release-v0.36.1.md)。

主要里程碑见 [资料与版本](https://slientvoice.github.io/ai-atlas/progress.html)。本文件从 v0.33 起记录代码发布范围。

## v0.36 · 2026-10-26

- 完成首批 AI 来源核对：入门九站与蓝图十个高频模块，明确具体表述、19 个一手来源及教学边界。
- 修正分词可逆性、输入/检索嵌入、因果注意力、SiLU 负值、KV 复用、采样默认值与护栏确定性等表述；更新入门叙事的执行顺序和预设图示。
- 法律观察补充适用条件；索引地图同步部分概念纠错，不把整个索引计为已核验。
- 新增表述与来源映射、模块纠错入口及正文指纹检查。
- 同步首页入口与项目文档。资料范围见 [v0.36 记录](docs/release-v0.36.md)。

## v0.35.1 · 2026-10-26

- 修复首页粒子覆盖不一致：开场、三个入口、阅读路线、合规观察、更新记录统一使用 GlassSurface；全景图显式保持静态，导航与深色区不挂载粒子。
- 粒子事件限定到所属模块，离开 / 取消指针时清除轨迹起点；不再因点击浮动导航触发其下方的模块。
- 减少动态偏好变更即时停止 / 恢复动画；窗口变宽或变窄时重新计算网格与画布精度，静态流体背景在缩放后仍正常显示。
- 保持原有字符、扩散、叠加与衰减算法，技术活页的内容和盘点日不变。图示说明见 [首页工程图示](docs/home-visuals.md)。

## v0.35 · 2026-10-26

- 谱系 v5 更新 DeepSeek V4.1 Flash-1017 的权重、别名、提示编码与工具边界。
- 新增 Kimi K3.1 Pro 服务与 Code 路由：仅思考模式；完整权重仍为 11 月 4 日发布计划，未套用旧 K3 许可。
- Meta 补充 Muse Spark Open 与 Glimmer 30B；分别记录 Muse Model License、Apache 2.0 与旧 Llama Community License。
- 补充 Decisions API 正式可用及 Claude Sonnet 5.5 的 between_tools / disabled 区别；既有家族区分目录复核日期与规格核对日期。
- 首页更新入口、进度和维护文档同步。工程蓝图保留 10 月 15 日的 v0.34，工业现场保留 9 月 18 日的 v2。
- 研究证据、日期冲突与检查记录见 [发布记录](docs/release-v0.35.md)。

## v0.34 · 2026-10-15

- 工程蓝图保留七平面、45 模块与实验，补充混合 / 稀疏 / CED 架构与缓存公式适用范围。
- 推理成本实验纳入 KV 读取；采样实验加入相关判断混合模型；工具报文更新为 MCP 2026-07-28，并区分模型接口与宿主协议。
- 修正 SentencePiece / BPE、GRPO / RLVR、R1-Zero / R1、投机解码收益等说明，补充评测配置与上下文权限边界。
- 谱系 v4 新增 GPT-6.1 Sol、Claude 5.5 系列、Gemini 4 Argon、Grok 4.7；复核 DeepSeek、Kimi 路由及逐型号许可。Meta API 状态保留待复核标记。
- 首页更新入口、进度记录和维护文档同步；工业现场仍为 2026-09-18 的 v2 快照。
- 研究与检查边界见 [发布记录](docs/release-v0.34.md)。

## v0.33 · 2026-09-19

- 首页改为系统概览与三个显著主入口，保留 Atlas Flow 风格。
- 新增原创交互模型剖面，展示从分词到生成的过程。
- 全站统一后退、前进、返回首页、全部页面和回到页首，为直接打开的子页提供稳定首页入口。
- 站内链接统一当前标签页打开，外部资料维持原有行为；修复蓝图深链接被初始化滚动打断的问题。
- 删除索引地图旧旗舰候选存档，保留七层技术节点。
- 首页可编辑源码、独立构建与锁文件纳入仓库，补充项目、导航、图示、发布和回滚文档。
- 工业现场 v2 与谱系 v3 的实质内容和盘点日期沿用上一轮更新。
