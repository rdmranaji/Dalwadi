"use client";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import { offices, partners } from "@/lib/site";
import { calledBy, langs, papers, ui, type Lang } from "@/lib/table";

// Seats round the table, as a share of the scene (560 x 464).
const seats = [[74, 190], [206, 92], [354, 92], [486, 190]];
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function PartnersTable() {
  const [lang, setLang] = useState<Lang>("en");
  const [picked, setPicked] = useState<string | null>(null);
  const [from, setFrom] = useState([0, 0]);
  const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(null);
  const start = useRef({ x: 0, y: 0, moved: false });
  const scene = useRef<HTMLDivElement>(null);
  const t = (k: string) => ui[k][lang];
  const paper = papers.find((p) => p.id === picked);
  const person = paper && paper.who !== null ? partners[paper.who] : null;
  const calls = person ? [offices[paper!.who === 3 ? 1 : 0]] : offices;

  function place(id: string, el: HTMLElement) {
    const a = el.getBoundingClientRect();
    const s = scene.current!.getBoundingClientRect();
    setFrom([a.left + a.width / 2 - (s.left + s.width / 2), a.top + a.height / 2 - (s.top + s.height * 0.584)]);
    setPicked(id);
    if (s.bottom + 120 > window.innerHeight) scene.current!.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }
  // Mouse and pen can drag. Touch taps, so that the page still scrolls.
  function down(e: PointerEvent<HTMLButtonElement>) {
    start.current = { x: e.clientX, y: e.clientY, moved: false };
    if (e.pointerType !== "touch" && e.button === 0) e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent<HTMLButtonElement>, id: string) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const x = e.clientX - start.current.x, y = e.clientY - start.current.y;
    if (!start.current.moved && Math.hypot(x, y) < 6) return;
    start.current.moved = true;
    setDrag({ id, x, y });
  }
  function up(e: PointerEvent<HTMLButtonElement>, id: string) {
    if (!start.current.moved) return;
    const s = scene.current!.getBoundingClientRect();
    if (e.clientX > s.left && e.clientX < s.right && e.clientY > s.top && e.clientY < s.bottom) place(id, e.currentTarget);
    setDrag(null);
  }

  return (
    <div className="wrap sit" lang={lang}>
      <div className="sit-text">
        <div className="langs" role="group" aria-label="Language">
          {langs.map(([id, name]) => <button key={id} type="button" lang={id} aria-pressed={lang === id} onClick={() => setLang(id)}>{name}</button>)}
        </div>
        <h1>{t("title")}</h1>
        <p className="lead">{t("lead")}</p>
        <div>
          <p className="ask-title" id="ask-title">{t("papers")}</p>
          <div className="papers" role="group" aria-labelledby="ask-title">
            {papers.map((p) => (
              <button
                key={p.id} type="button" aria-pressed={picked === p.id} className={drag?.id === p.id ? "dragging" : undefined}
                style={drag?.id === p.id ? { transform: `translate(${drag.x}px, ${drag.y}px) rotate(-3deg)` } : undefined}
                onPointerDown={down} onPointerMove={(e) => move(e, p.id)} onPointerUp={(e) => up(e, p.id)} onPointerCancel={() => setDrag(null)}
                onClick={(e) => { if (start.current.moved) start.current.moved = false; else place(p.id, e.currentTarget); }}
              >{p.name[lang]}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="sit-table">
        <div ref={scene} className={drag ? "scene waiting" : "scene"}>
          <svg viewBox="0 0 560 464" aria-hidden="true">
            <path className="chair" d="M206 456v-46a26 26 0 0 1 26-26h96a26 26 0 0 1 26 26v46a8 8 0 0 1-8 8h-132a8 8 0 0 1-8-8z" />
            <ellipse className="table-edge" cx="280" cy="284" rx="232" ry="126" />
            <ellipse className="table-top" cx="280" cy="270" rx="232" ry="126" />
            {paper && seats.map(([x, y], i) => (paper.who === null || paper.who === i) && (
              <path key={`${paper.id}${i}`} className="link" d={`M280 262 Q${(280 + x) / 2} ${y + 96} ${x} ${y + 40}`} />
            ))}
            {[[136, 300], [424, 300]].map(([x, y]) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                <ellipse className="saucer" cx="0" cy="16" rx="27" ry="10" />
                <path className="glass" d="M-14-14h28l-4 30a10 4 0 0 1-20 0z" />
                <ellipse className="chai" cx="0" cy="-13" rx="13" ry="4.5" />
                <path className="steam" d="M-5-22c-5-7 5-10 0-18M5-22c-5-7 5-10 0-18" />
              </g>
            ))}
          </svg>
          {partners.map((p, i) => {
            const on = !!paper && (paper.who === null || paper.who === i);
            return (
              <div key={p.name} className={`seat${on ? " on" : ""}${paper && !on ? " off" : ""}`} style={{ left: pct(seats[i][0], 560), top: pct(seats[i][1], 464) }}>
                <Image src={p.photo} alt="" priority={i < 4} />
                <span>{calledBy[i][lang]}</span>
              </div>
            );
          })}
          {paper
            ? <div key={paper.id} className="on-table" style={{ "--x": `${from[0]}px`, "--y": `${from[1]}px` } as CSSProperties}>{paper.name[lang]}<i /><i /><i /></div>
            : <div className="spot">{t("drop")}</div>}
          <span className="your-chair">{t("you")}</span>
        </div>

        <div className="reply" aria-live="polite">
          {paper ? (
            <div key={paper.id} className="reply-text">
              <p>{t("sit")} <strong>{person ? person.name : t("all")}</strong></p>
              <p>{paper.first[lang]}</p>
            </div>
          ) : <p className="reply-text">{t("ready")}</p>}
          <p className="calls">
            {calls.map((o) => <a key={o.city} className="button" href={`tel:${o.tel}`}>{t(o.city)}<span>{o.phone}</span></a>)}
          </p>
        </div>
      </div>
    </div>
  );
}
