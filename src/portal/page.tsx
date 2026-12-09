import { useState } from "react";
import LayerAtlas from "./LayerAtlas";
import { AtlasFlowAtmosphere } from "./AmbientEffects";
import SiteNavigation from "./SiteNavigation";
import { siteName } from "../../assets/site-navigation.mjs";
import OverviewMap from "./OverviewMap";
import "./home.css";
import "./field-guide.css";

declare const __ATLAS_STATIC_BASE__: string;
const base = typeof __ATLAS_STATIC_BASE__ === "undefined" ? "https://slientvoice.github.io/ai-atlas" : __ATLAS_STATIC_BASE__;
const url = (file: string) => base + "/" + file;

export const metadata = {
  title: siteName + " · AI Atlas",
  description: "沿七个技术层理解 AI 系统，并查工程蓝图、工业现场工具词典、模型门派谱系与合同问答九站。",
};

const journeyStops = [
  ["01", "抵达机房", "thread.html#st1"],
  ["02", "切分句子", "thread.html#st2"],
  ["03", "编号向量", "thread.html#st3"],
  ["04", "层间注意", "thread.html#st4"],
  ["05", "合同检索", "thread.html#st5"],
  ["06", "路径判断", "thread.html#st6"],
  ["07", "逐词生成", "thread.html#st7"],
  ["08", "出门安检", "thread.html#st8"],
  ["09", "回到界面", "thread.html#st9"],
] as const;

export default function Portal() {
  const [diagramOpen, setDiagramOpen] = useState(false);

  return <div className="home-v2 field-guide" id="top">
    <AtlasFlowAtmosphere />
    <a className="home-skip" href="#routes">跳到正文</a>
    <SiteNavigation base={base}/>
    <main className="guide-main" id="routes" tabIndex={-1}>
      <section className="glass panorama" id="overview" aria-labelledby="panorama-title">
        <div className="pano-copy">
          <p className="kicker">七个技术层 · 28 个节点</p>
          <h1 id="panorama-title"><a href={url("index-map.html")}>{siteName}</a></h1>
          <p className="lead">从算力到产品，沿七个技术层拆解 AI 系统。<br/>逐层标注数据授权、模型许可与输出责任。</p>
          <a className="pano-link" href={url("index-map.html#map")}>打开全景地图</a>
        </div>
        <LayerAtlas base={base}/>
      </section>

      <section className="volumes-stage" id="volumes" aria-label="三本核心活页">
        <div className="volumes-grid">
          <article className="glass vol-card vol-blueprint">
            <div className="vol-top">
              <span className="vol-code">01 · 原理与实验</span>
              <span className="vol-ver">v0.37 · 49 实验</span>
            </div>
            <h2><a href={url("blueprint.html")}>工程蓝图</a></h2>
            <p className="vol-desc">按七个工程平面拆开算力、训练、模型结构、推理调度与 Agent 系统，附 49 个浏览器本地交互实验。</p>
            <dl className="vol-index">
              <div><dt>P0–P1</dt><dd>GPU · 屋顶线 · 预训练 · 供应链</dd></div>
              <div><dt>P2–P3</dt><dd>注意力 · MoE · KV 缓存 · 循环深度</dd></div>
              <div><dt>P4–P6</dt><dd>RAG · MCP · 沙箱 · 多模态 · 具身</dd></div>
            </dl>
            <div className="vol-actions">
              <a className="text-action" href={url("blueprint.html")}>进入工程蓝图 <span aria-hidden="true">→</span></a>
              <button
                type="button"
                className="vol-toggle"
                aria-expanded={diagramOpen}
                aria-controls="blueprint-preview"
                onClick={() => setDiagramOpen((open) => !open)}
              >
                {diagramOpen ? "收起工程图示" : "预览关系图与剖面"}
                <span aria-hidden="true">{diagramOpen ? "⌃" : "⌄"}</span>
              </button>
            </div>
          </article>

          <article className="glass vol-card vol-toolchain">
            <div className="vol-top">
              <span className="vol-code">02 · 工具参考词典</span>
              <span className="vol-ver">v5 · 44 条目</span>
            </div>
            <h2><a href={url("toolchain.html")}>工业现场</a></h2>
            <p className="vol-desc">按六道工位与工作台收录真实在用的硬件栈、托管云、网关、向量库、低代码与桌面端，逐条核对许可与来源。</p>
            <dl className="vol-index">
              <div><dt>ST.00–02</dt><dd>算力栈 · 文档清洗 · 权重验签</dd></div>
              <div><dt>ST.03–04</dt><dd>云端 MaaS · 网关 · 向量库 · 沙箱</dd></div>
              <div><dt>QC · DEV</dt><dd>红队评测 · 编程 Agent · 桌面端</dd></div>
            </dl>
            <div className="vol-actions">
              <a className="text-action" href={url("toolchain.html")}>查阅工具词典 <span aria-hidden="true">→</span></a>
              <a className="vol-subaction" href={url("toolchain.html#finder")}>按关键词检索</a>
            </div>
          </article>

          <article className="glass vol-card vol-genealogy">
            <div className="vol-top">
              <span className="vol-code">03 · 许可与条款档案</span>
              <span className="vol-ver">v8 · 14 家族</span>
            </div>
            <h2><a href={url("genealogy.html")}>模型门派谱系</a></h2>
            <p className="vol-desc">逐家对照国内外 14 个模型家族的权重开放度、营收闸门、地域排除、API 留存条款与知识产权赔偿边界。</p>
            <dl className="vol-index">
              <div><dt>美 · 6 家</dt><dd>OpenAI · Anthropic · Google · Meta · Grok · Amazon</dd></div>
              <div><dt>欧 · 1 家</dt><dd>Mistral AI（EU AI Act 参照）</dd></div>
              <div><dt>中 · 7 家</dt><dd>DeepSeek · Qwen · Kimi · GLM · 豆包 · 混元 · MiniMax</dd></div>
            </dl>
            <div className="vol-actions">
              <a className="text-action" href={url("genealogy.html#matrix-title")}>对照 14 家档案 <span aria-hidden="true">→</span></a>
              <a className="vol-subaction" href={url("genealogy.html#selection-notes")}>选型核对项</a>
            </div>
          </article>
        </div>

        {diagramOpen && (
          <div className="glass blueprint-drawer" id="blueprint-preview">
            <div className="drawer-head">
              <span className="kicker">工程蓝图 · 交互预览</span>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setDiagramOpen(false)}
                aria-label="收起工程图示"
              >
                收起 <span aria-hidden="true">×</span>
              </button>
            </div>
            <OverviewMap base={base}/>
          </div>
        )}
      </section>

      <section className="glass contract-entry" id="start" aria-labelledby="contract-title">
        <div className="contract-copy">
          <p className="kicker">入门读本 · 一句话的旅程</p>
          <h2 id="contract-title"><a href={url("thread.html")}>从一个合同开始</a></h2>
          <p>若不想先翻术语，可以从一句真实提问读起——“帮我看看这份合同里的解约条款。”沿着这次请求走完九站，看文本如何切分、系统如何检索权限内条款，以及最终回答怎么落到屏幕。</p>
          <a className="text-action" href={url("thread.html")}>从第一站开始跟读 <span aria-hidden="true">→</span></a>
        </div>
        <div className="contract-aside">
          <figure className="contract-excerpt">
            <figcaption>合同节选 <span>教学示例</span></figcaption>
            <p><b>12.2</b> 任一方均可<mark>提前 30 日以书面形式通知</mark>对方解除本合同。</p>
          </figure>
          <ol className="journey-rail" aria-label="合同问答九站目录">
            {journeyStops.map(([num, label, target]) => (
              <li key={target}>
                <a href={url(target)}>
                  <span>{num}</span>
                  <b>{label}</b>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer id="method" className="guide-footer">
        <div>
          <strong>{siteName}</strong>
          <span className="footer-meta">蓝图 v0.37 · 现场 v5 · 谱系 v8</span>
        </div>
        <nav aria-label="其他资料">
          <a href={url("progress.html#review-status")}>来源与核对日期</a>
          <a href={url("progress.html#vlist")}>版本记录</a>
          <a href="https://ai-reg-tracker.jiamaooooo.workers.dev/" target="_blank" rel="noopener noreferrer">AI 监管观察 <span aria-hidden="true">↗</span></a>
        </nav>
      </footer>
    </main>
  </div>;
}
