"use client";
import { useState } from "react";

const layers = [
  ["算力", "GPU、云与机房", "#286bd7"],
  ["数据", "采集与清洗", "#11856d"],
  ["模型", "架构与训练", "#b27813"],
  ["对齐", "偏好与安全", "#508342"],
  ["部署", "权重与 API", "#7658b7"],
  ["应用", "检索与工具", "#c36735"],
  ["产品", "界面与标识", "#ae4e85"],
] as const;

// The top tile is L0, matching the legend. Paint lower tiles first.
const stack = layers.map(([name, , color], i) => ({ name, color, i })).reverse();

export default function LayerAtlas({ base }: { base: string }) {
  const [active, setActive] = useState<number | null>(null);
  const target = (i: number) => base + "/index-map.html#layer-" + i;
  return <div className="layer-atlas" onMouseLeave={() => setActive(null)}>
    <svg className="layer-section" viewBox="0 0 266 259" aria-hidden="true">
      <defs>
        <linearGradient id="tile" x2=".8" y2="1">
          <stop stopColor="#fff"/><stop offset="1" stopColor="#e3ecff"/>
        </linearGradient>
        <pattern id="mesh" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#7694c9" strokeWidth="1"/>
        </pattern>
        <g id="chip-pin">
          <path d="M-42 0H-28M28 0H42"/>
        </g>
      </defs>
      <path className="section-datum" d="M10 25v192M110 1v255M210 25v192M5 215l105 37 105-37" />
      {stack.map(({ name, i, color }) => (
        <a key={name} href={target(i)} tabIndex={-1} className={active === i ? "slice highlighted" : "slice"}
          onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}>
          <g transform={`translate(0 ${i * 27})`} color={color}>
            <path className="slice-edge" d="M10 45 110 80 210 45v6l-100 35-100-35Z" />
            <path className="slice-top" d="M10 45 110 10 210 45 110 80Z"/>
            <g transform="matrix(.5 .175 -.5 .175 110 10)">
              <rect width="200" height="200" fill="url(#mesh)"/>
              {i === 0 && <g transform="translate(100 100)" className="compute-chip">
                {[-18,-9,0,9,18].map(n => <use key={n} href="#chip-pin" y={n}/>)}
                <g transform="rotate(90)">
                  {[-18,-9,0,9,18].map(n => <use key={n} href="#chip-pin" y={n}/>)}
                </g>
                <rect x="-32" y="-32" width="64" height="64" rx="6" />
                <rect x="-24" y="-24" width="48" height="48" rx="4" />
                <path d="M-19-19h17v17h-17zM2-19h17v17H2zM-19 2h17v17h-17zM2 2h17v17H2z" />
              </g>}
            </g>
            <path className="slice-trace" d={`M210 45H224L249 ${18.5 + 10*i}H266`} />
            <circle cx="210" cy="45" r="3.4" fill={color} stroke="#fff"/>
          </g>
        </a>
      ))}
    </svg>
    <ol className="layer-legend" aria-label="全景地图的七个技术层">
      {layers.map(([name, topic, color], i) => <li key={name}>
        <a href={target(i)} className={active === i ? "highlighted" : undefined}
          onFocus={() => setActive(i)} onBlur={() => setActive(null)}
          onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}>
          <i style={{ background: color }} aria-hidden="true" /><span className="layer-code">L{i}</span>
          <strong>{name}</strong><span className="layer-topic">{topic}</span>
          <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m4 2 4 4-4 4"/></svg>
        </a>
      </li>)}
    </ol>
  </div>;
}
