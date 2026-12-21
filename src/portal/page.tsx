import { Fragment, useEffect, useRef, useState } from "react";
import LayerAtlas from "./LayerAtlas";
import { AtlasFlowAtmosphere } from "./AmbientEffects";
import SiteNavigation from "./SiteNavigation";
import { siteName } from "../../assets/site-navigation.mjs";
import OverviewMap from "./OverviewMap";
import EntryLink from "./EntryLink";
import "./home.css";
import "./field-guide.css";
import "./entry-links.css";

declare const __ATLAS_STATIC_BASE__: string;
const base = typeof __ATLAS_STATIC_BASE__ === "undefined" ? "https://slientvoice.github.io/ai-atlas" : __ATLAS_STATIC_BASE__;
const url = (file: string) => base + "/" + file;

export const metadata = {
  title: siteName + " · AI Atlas",
  description: "从七层地图看懂 AI 系统，动手做实验、查工具、比较模型。也可以从一次合同问答开始，跟着一句话走完九站。",
};

const journeyStops = [
  "抵达机房", "切分句子", "转成向量",
  "计算注意力", "检索合同", "选择路径",
  "逐步生成", "检查输出", "显示回答",
];

const volumes = [
  {
    id: "blueprint", title: "工程蓝图", count: "49 个实验",
    description: ["在浏览器里做实验、调整参数，", "观察模型如何学习和生成回答。"],
    topics: [
      ["模型如何利用上文？", "注意力", "mod-attn"],
      ["怎样从文档里找答案？", "RAG", "mod-rag"],
      ["如何限制智能体的权限？", "沙箱", "mod-sandbox"],
    ],
    action: "进入工程蓝图",
    icon: <path d="M12 2 21 7v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5V15" />,
  },
  {
    id: "toolchain", title: "工业现场", count: "44 个条目",
    description: ["从训练到部署，按任务查找工具，", "了解各自的适用场景和许可。"],
    topics: [
      ["在本机运行模型", "Ollama", "t-ollama"],
      ["从知识库找相关段落", "向量数据库", "t-vectordb"],
      ["搭建问答工作流", "Dify", "t-dify"],
    ],
    action: "查阅工具词典",
    icon: <><rect x="2.5" y="3.5" width="19" height="7" rx="2" /><rect x="2.5" y="13.5" width="19" height="7" rx="2" /><path d="M6 7h.5m3 0H10m-4 10h.5m3 0h.5m5-10h3m-3 10h3"/></>,
  },
  {
    id: "genealogy", title: "模型门派谱系", count: "14 个家族",
    description: ["比较不同模型的架构与能力，", "核对商用许可和 API 数据留存条款。"],
    topics: [
      ["模型架构与开放权重", "DeepSeek", "deepseek"],
      ["不同版本的商用许可", "Qwen", "qwen"],
      ["API 调用与数据留存", "OpenAI", "openai"],
    ],
    action: "对比模型家族",
    icon: <><circle cx="12" cy="5" r="3" /><circle cx="5" cy="19" r="3" /><circle cx="19" cy="19" r="3" /><path d="M12 8v4m-7 4v-4h14v4"/></>,
  },
] as const;

export default function Portal() {
  const [diagramOpen, setDiagramOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (diagramOpen) {
      preview.current?.focus({ preventScroll: true });
      preview.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [diagramOpen]);

  function closeDiagram() {
    setDiagramOpen(false);
    trigger.current?.focus({ preventScroll: true });
    trigger.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }

  return <div className="home-v2 field-guide" id="top">
    <AtlasFlowAtmosphere />
    <a className="home-skip" href="#routes">跳到正文</a>
    <SiteNavigation base={base}/>
    <main className="guide-main" id="routes" tabIndex={-1}>
      <section className="glass panorama" id="overview" aria-labelledby="panorama-title">
        <div className="pano-copy">
          <p className="kicker"><span>AI ATLAS</span>7 个技术层 · 28 个节点</p>
          <h1 id="panorama-title"><a href={url("index-map.html")}><span>AI</span> 技术与合规全景</a></h1>
          <p className="lead">从算力到产品，看懂 AI 系统如何运转。<br/>逐层了解数据来源、模型许可与内容标识。</p>
          <div className="pano-actions">
            <EntryLink kind="map" href={url("index-map.html#map")}>打开全景地图</EntryLink>
            <EntryLink kind="case" href={url("thread.html")}>从案例入门</EntryLink>
          </div>
        </div>
        <LayerAtlas base={base}/>
        <nav className="compact-volumes" aria-label="参考书直达">
          {volumes.map(volume => <a key={volume.id} href={url(volume.id + ".html")}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{volume.icon}</svg>
            {volume.title}
          </a>)}
        </nav>
      </section>

      <section className="volumes-stage" id="volumes" aria-label="三本参考书">
        {volumes.map(volume => {
          const page = url(volume.id + ".html");
          return <Fragment key={volume.id}>
            <article className={"glass vol-card vol-" + volume.id} id={volume.id}>
              <header className="vol-top">
                <svg viewBox="0 0 24 24" aria-hidden="true">{volume.icon}</svg>
                <h2><a href={page}>{volume.title}</a></h2>
                <span>{volume.count}</span>
              </header>
              <p className="vol-desc">{volume.description.map(line => <span key={line}>{line}</span>)}</p>
              <ul className="vol-index">
                {volume.topics.map(([topic, label, fragment]) => (
                  <li key={fragment}><a href={page + "#" + fragment}>
                    <span>{topic}</span><small>{label}</small>
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m4 2 4 4-4 4"/></svg>
                  </a></li>
                ))}
              </ul>
              <div className="vol-actions">
                <EntryLink kind={volume.id} href={page}>{volume.action}</EntryLink>
                {volume.id === "blueprint" &&
                  <button type="button" className="vol-toggle" ref={trigger}
                    aria-expanded={diagramOpen} aria-controls="blueprint-preview"
                    onClick={() => diagramOpen ? closeDiagram() : setDiagramOpen(true)}>
                    {diagramOpen ? "收起图示" : "关系图与剖面"}
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>
                  </button>}
              </div>
            </article>
            {volume.id === "blueprint" &&
              <div className="glass blueprint-drawer" id="blueprint-preview" hidden={!diagramOpen}
                ref={preview} role="region" aria-label="工程蓝图预览" tabIndex={-1}
                onKeyDown={event => { if (event.key === "Escape") closeDiagram(); }}>
                {diagramOpen && <OverviewMap base={base} onClose={closeDiagram}/>}
              </div>}
          </Fragment>;
        })}
      </section>

      <section className="glass contract-entry" id="start" aria-labelledby="contract-title">
        <div className="contract-copy">
          <p className="kicker"><span>一句话的旅程</span>合同问答 · 九站入门</p>
          <h2 id="contract-title"><a href={url("thread.html")}><span>“帮我看看这份</span><wbr/><span>合同里的解约条款。”</span></a></h2>
          <p>回答里的“提前 30 日”从哪来？跟着这次提问，看系统如何检索第 12.2 条，模型又如何依据原文作答。</p>
          <EntryLink kind="journey" href={url("thread.html#st1")}>从第一站开始</EntryLink>
        </div>
        <div className="contract-aside">
          <figure className="contract-excerpt">
            <figcaption>示例合同 · 第 12.2 条</figcaption>
            <p>任一方均可<mark>提前 30 日以书面形式通知</mark>对方解除本合同。</p>
          </figure>
          <ol className="journey-rail" aria-label="合同问答九站目录">
            {journeyStops.map((label, index) => (
              <li key={label}>
                <a href={url("thread.html#st" + (index + 1))}>
                  <span>0{index + 1}</span>{label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer id="method" className="guide-footer">
        <div>
          <strong>{siteName}</strong>
          <span className="footer-meta">蓝图 v0.37 · 现场 v5 · 谱系 v10</span>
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
