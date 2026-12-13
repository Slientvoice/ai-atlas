"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import ModelCutaway from "./ModelCutaway";
import GlassSurface from "./GlassSurface";

const planes = [
  { code: "P0", name: "物理底座", short: "算力 · 显存 · 互联", count: 5, color: "#536579", description: "比较 GPU 的计算速度和显存带宽，看看哪些任务受算力限制，哪些受数据搬运速度限制。" },
  { code: "P1", name: "训练流水线", short: "语料 · 学习 · 供应链", count: 10, color: "#9b7025", description: "从清洗语料到训练和评测，看看模型如何学会预测下一个词元，再通过微调和偏好优化学习遵循指令。" },
  { code: "P2", name: "模型本体", short: "表示 · 注意力 · 稀疏记忆", count: 11, color: "#365fd3", description: "跟着一段文字，看词元如何变成向量，注意力如何汇集上文信息，模型又如何预测下一个词元。" },
  { code: "P3", name: "推理服务", short: "缓存 · 量化 · 循环深度", count: 7, color: "#7158ba", description: "从等待第一个字到整段回答生成，看看缓存、量化与采样策略如何影响速度、显存和输出。" },
  { code: "P4", name: "系统组装", short: "检索 · 协议 · 隔离沙箱", count: 8, color: "#148065", description: "模型怎样查阅合同、调用工具？从检索到权限控制，看应用如何把模型接入真实业务。" },
  { code: "P5", name: "多模态", short: "图像 · 视频 · 语音", count: 6, color: "#b5583b", description: "从识别一张照片到生成一段视频，看视觉、语音和文本如何在模型中结合。" },
  { code: "P6", name: "具身与世界", short: "世界模型 · VLA", count: 2, color: "#9b4f79", description: "看机器人怎样把视觉信息和语言指令转成动作，以及怎样用世界模型预测动作的结果。" },
] as const;

export default function OverviewMap({ base, onClose }: { base: string; onClose: () => void }) {
  const [selected, setSelected] = useState(4);
  const [view, setView] = useState<"system" | "model">("system");
  const plane = planes[selected];

  function planeButton(index: number, variant = "") {
    const item = planes[index];
    return (
      <button type="button" className={`home-plane ${variant}`} key={item.code}
        style={{ "--plane-color": item.color } as CSSProperties}
        aria-pressed={selected === index} aria-controls="plane-detail"
        aria-label={`${item.code} ${item.name}，${item.count} 个交互实验`}
        onClick={() => setSelected(index)}>
        <span className="home-plane-code">{item.code}<span className="home-plane-count">{String(item.count).padStart(2, "0")}</span></span>
        <strong>{item.name}</strong><small>{item.short}</small>
      </button>
    );
  }

  return (
    <GlassSurface className="home-overview" id="engineering-map" aria-labelledby="overview-title">
      <div className="home-map-heading">
        <h3 id="overview-title">工程蓝图预览</h3>
        <div className="home-map-views" role="group" aria-label="工程图示">
          <button type="button" aria-pressed={view === "system"} aria-controls="overview-content" onClick={() => setView("system")}>系统关系图</button>
          <button type="button" aria-pressed={view === "model"} aria-controls="overview-content" onClick={() => setView("model")}>模型剖面</button>
        </div>
        <button type="button" className="drawer-close" onClick={onClose} aria-label="收起工程图示">
          收起 <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="home-overview-content" id="overview-content">
      {view === "model" ? <ModelCutaway base={base} /> : <>
      <div className="home-map-diagram" role="group" aria-label="七个技术平面，点击查看简介和章节入口">
        <div className="home-map-caption"><span>7 个技术平面 · 49 个交互实验</span><span>点选一个平面，继续深入 <span aria-hidden="true">↓</span></span></div>
        <div className="home-main-chain">
          {[1, 2, 3, 4].map((index) => <div className="home-chain-step" key={index}>
            {planeButton(index)}{index < 4 && <span className="home-chain-arrow" aria-hidden="true">→</span>}
          </div>)}
        </div>
        <div className="home-foundation">
          <span className="home-support-line" aria-hidden="true"><i /><i /><i /><i /></span>
          {planeButton(0, "home-plane-wide")}
          <span className="home-foundation-note">支撑整条工程链 <span aria-hidden="true">↑</span></span>
        </div>
        <div className="home-extensions">
          <div className="home-extension-label"><b>能力延伸</b><span>跨越模型与系统</span></div>
          {planeButton(5, "home-plane-extension")}{planeButton(6, "home-plane-extension")}
        </div>
      </div>
      <div className="home-plane-detail" id="plane-detail" style={{ "--plane-color": plane.color } as CSSProperties}>
        <div aria-live="polite" aria-atomic="true">
          <div className="home-detail-title"><span>{plane.code}</span><h3>{plane.name}</h3><small>{plane.count} 个实验</small></div>
          <p>{plane.description}</p>
        </div>
        <a className="home-detail-link" href={`${base}/blueprint.html#pl${selected}`}>深入{plane.name}<span aria-hidden="true">↗</span></a>
      </div>
      <p className="home-map-footnote">训练让模型获得能力。日常问答通常直接调用已训练的模型。</p>
      </>}
      </div>
    </GlassSurface>
  );
}
