import { useEffect, useRef } from "react";

// Coordinates stay inside each link. The text alone is the accessible name.
function trace(d: string) {
  return <>
    <path className="entry-track" d={d}/>
    <path className="entry-signal" d={d} pathLength="100"/>
  </>;
}

const drawings = {
  map: <svg viewBox="0 0 48 26">
    {trace("M4 17H15L24 8H43")}
    <circle className="entry-dot" cx="4" cy="17" r="2.7"/>
    <path className="entry-tip" d="m38 3 5 5-5 5"/>
  </svg>,
  case: <svg viewBox="0 0 24 24">
    <path d="M12 6C10 4 5 3.5 2 5v14c3-1.5 8-1 10 1 2-2 7-2.5 10-1V5c-3-1.5-8-1-10 1Zm0 0v14"/>
    <path className="entry-leaf" d="M12 6Q16 1.5 21 3v14q-5 0-9 3Z"/>
  </svg>,
  blueprint: <svg viewBox="0 0 54 32">
    <path className="entry-layer" d="m3 20 13 5 13-5"/>
    <path className="entry-layer" d="m3 15 13 5 13-5"/>
    <path className="entry-layer" d="M3 10 16 5l13 5-13 5Z"/>
    <path className="entry-tip" d="M34 16h15m-5-5 5 5-5 5"/>
  </svg>,
  toolchain: <svg viewBox="0 0 116 38">
    <path className="entry-ghost" d="M3 8H27L38 19M43 19l11 11h23l11-11"/>
    {trace("M3 19H110")}
    {[17, 46, 75].map(x => <rect key={x} className="entry-station" x={x-4} y="15" width="8" height="8" rx="1.7"/>)}
    <path className="entry-tip" d="m105 14 5 5-5 5"/>
  </svg>,
  genealogy: <svg viewBox="0 0 116 38">
    {trace("M5 19H110")}
    {trace("M22 19C37 19 34 7 49 7H71")}
    {trace("M39 19C54 19 51 31 66 31H89")}
    <circle className="entry-dot" cx="5" cy="19" r="2.6"/>
    <circle className="entry-node" cx="49" cy="7" r="2.5"/>
    <circle className="entry-node" cx="56" cy="19" r="3.5"/>
    <circle className="entry-node" cx="71" cy="7" r="3.1"/>
    <circle className="entry-node" cx="89" cy="31" r="3.1"/>
    <path className="entry-tip" d="m105 14 5 5-5 5"/>
  </svg>,
  journey: <svg viewBox="0 0 68 26">
    {trace("M4 13H62")}
    {[4, 22, 40].map(x => <circle key={x} className="entry-stop" cx={x} cy="13" r="2.8"/>)}
    <path className="entry-tip" d="m57 8 5 5-5 5"/>
  </svg>,
};

type EntryProps = { kind: keyof typeof drawings; href: string; children: string };

// A pointer or keyboard user may arrive before the staggered reveal finishes.
function replayIfEntering(link: HTMLAnchorElement) {
  if (!link.classList.contains("entry-arrival")) return;
  link.classList.remove("entry-arrival");
  const art = link.querySelector(".entry-art");
  for (const animation of art?.getAnimations?.({ subtree: true }) ?? []) {
    animation.currentTime = 0;
  }
}

export default function EntryLink({ kind, href, children }: EntryProps) {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const element = link.current;
    if (!element || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Play once when the link is visible, including below-the-fold and touch layouts.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .6) return;
      if (!element.matches(":hover,:focus-visible")) element.classList.add("entry-arrival");
      observer.disconnect();
    }, { threshold: .6 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const className = kind === "case" ? "case-link" : "guide-action";
  return <a ref={link} className={className + " entry-link entry-" + kind} href={href}
    onPointerEnter={event => {
      if (event.pointerType !== "touch") replayIfEntering(event.currentTarget);
    }}
    onFocus={event => {
      if (event.currentTarget.matches(":focus-visible")) replayIfEntering(event.currentTarget);
    }}
    onAnimationEnd={event => {
      if (event.animationName === "entry-point" || event.animationName === "entry-turn") {
        event.currentTarget.classList.remove("entry-arrival");
      }
    }}>
    <span>{children}</span>
    <span className="entry-art" aria-hidden="true">{drawings[kind]}</span>
  </a>;
}
