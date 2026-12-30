"use client";
import { useEffect, useRef, useState } from "react";
import { site, projects, lists } from "@/data/site";

const TONES = ["#c2401c", "#6d3b2a", "#9a5526", "#1d3a9e", "#66736f", "#1f4a3f"];
const Photo = ({ src, i = 0 }: { src: string; i?: number }) =>
  src ? <img className="photo" src={src} alt="" loading="lazy" />
    : <span className="photo ph" style={{ background: `linear-gradient(160deg,${TONES[i % 6]},#0b0b0b 90%)` }}>Photo {i + 1}</span>;
const two = (n: number) => String(n).padStart(2, "0");
const Big = ({ children }: { children: string }) => <span className="line"><i key={children}>{children}</i></span>;

type View = "home" | "strip" | "gallery";

export default function Page() {
  const [load, setLoad] = useState(0);
  const [view, setView] = useState<View>("home");
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [shot, setShot] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [tab, setTab] = useState<keyof typeof lists>("Awards");
  const [time, setTime] = useState("");
  const current = useRef<View>("home");
  const locked = useRef(false);
  const swipe = useRef(0);

  // One trigger plays the whole move: deck → strip → gallery, and back
  const go = (to: "home" | "gallery") => {
    if (current.current === to || locked.current) return;
    locked.current = true;
    current.current = to;
    setOpen(null); setView("strip");
    setTimeout(() => setView(to), 650);
    setTimeout(() => { locked.current = false; }, 1700);
  };

  useEffect(() => {
    const load = setInterval(() => setLoad((n) => Math.min(100, n + 3)), 30);
    const clock = setInterval(() => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" })), 1000);
    let last = 0, y = 0, hold = false;
    const handle = (d: number, e: Event) => {
      if ((e.target as Element).closest(".column,.viewer,.menu")) return;
      if (locked.current || hold) return e.preventDefault();
      if (window.scrollY > 2 || Math.abs(d) < 8) return;
      if (current.current === "home" && d > 0) { e.preventDefault(); hold = true; go("gallery"); }
      if (current.current === "gallery" && d < 0) { e.preventDefault(); hold = true; go("home"); }
    };
    const wheel = (e: WheelEvent) => { if (e.timeStamp - last > 200) hold = false; last = e.timeStamp; handle(e.deltaY, e); };
    const start = (e: TouchEvent) => { y = e.touches[0].clientY; hold = false; };
    const move = (e: TouchEvent) => handle(y - e.touches[0].clientY, e);
    addEventListener("wheel", wheel, { passive: false });
    addEventListener("touchstart", start, { passive: true });
    addEventListener("touchmove", move, { passive: false });
    return () => { clearInterval(load); clearInterval(clock); removeEventListener("wheel", wheel); removeEventListener("touchstart", start); removeEventListener("touchmove", move); };
  }, []);

  const jump = (id: string) => {
    setMenu(false);
    if (id === "gallery" || id === "home") { scrollTo({ top: 0, behavior: "smooth" }); go(id); }
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  const step = (d: number) => setAt((n) => Math.max(0, Math.min(projects.length - 1, n + d)));
  const project = open === null ? null : projects[open];
  const ready = load === 100;

  return (
    <main>
      <div className={`loader ${ready ? "done" : ""}`} aria-hidden><b>{load}%</b><i style={{ height: `${load * 0.45}svh` }} /></div>

      <nav>
        <button onClick={() => jump("home")}><span className="wide">{site.name}</span><span className="narrow">Home</span></button>
        <div className="wide">
          <a href={site.instagram.url} target="_blank" rel="noreferrer">Instagram</a>
          <button onClick={() => jump("gallery")}>Gallery</button>
          <button onClick={() => jump("contact")}>Contact</button>
        </div>
        <button className="narrow burger" aria-label="Menu" onClick={() => setMenu(true)}><i /><i /></button>
      </nav>
      {menu && <div className="menu">
        <button className="close" onClick={() => setMenu(false)} aria-label="Close">×</button>
        <button onClick={() => jump("gallery")}>Gallery ({projects.length})</button>
        <button onClick={() => jump("instagram")}>Instagram</button>
        <button onClick={() => jump("contact")}>Contact</button>
      </div>}

      <section className={`stage ${view} ${ready ? "ready" : ""} ${open !== null ? "opened" : ""}`} style={{ "--o": at } as React.CSSProperties}
        onTouchStart={(e) => { swipe.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - swipe.current; if (view === "gallery" && open === null && Math.abs(d) > 40) step(d < 0 ? 1 : -1); }}>
        {projects.map((pr, i) => (
          <button key={pr.title} className={`card ${open === i ? "chosen" : ""}`} style={{ "--i": i, "--r": `${[0, 7, 13, -5, 17, -10][i % 6]}deg`, zIndex: 10 - i } as React.CSSProperties}
            onClick={() => (view === "home" ? go("gallery") : setOpen(i))}>
            <Photo src={pr.images[0]} i={i} />
            <span className="caption">{pr.title}<small>{two(pr.images.length)} images</small></span>
          </button>
        ))}

        <h1 className="hello">{site.hello.map((l) => <span className="line" key={l}><i>{l}</i></span>)}</h1>
        <div className="foot"><span>{site.name}</span><p>{site.role[0]}<br />{site.role[1]}</p><span>©2026</span></div>

        {project && <div className="column" style={{ "--i": open } as React.CSSProperties}>
          {project.images.map((src, i) => <button key={i} onClick={() => setShot(i)}><Photo src={src} i={i} /></button>)}
        </div>}

        <div className="arrows">
          {project ? <button onClick={() => setOpen(null)} aria-label="Close project">×</button> : <>
            <button onClick={() => step(-1)} aria-label="Previous">←</button>
            <button onClick={() => step(1)} aria-label="Next">→</button></>}
        </div>
        <h2 className="title"><Big>{two(project ? project.images.length : projects.length)}</Big><Big>{project ? project.title : "Gallery"}</Big></h2>
      </section>

      {project && shot !== null && <div className="viewer">
        <div className="thumbs">{project.images.map((src, i) => <button key={i} className={i === shot ? "on" : ""} onClick={() => setShot(i)}><Photo src={src} i={i} /></button>)}</div>
        <button className="large" onClick={() => setShot((shot + 1) % project.images.length)}><Photo src={project.images[shot]} i={shot} /><span>{two(shot + 1)}/{two(project.images.length)}</span></button>
        <button className="round" onClick={() => setShot(null)} aria-label="Close">×</button>
      </div>}

      <section id="instagram" className="split">
        <div className="insta">
          <a href={site.instagram.url} target="_blank" rel="noreferrer">Follow +</a>
          <div className="mini"><Photo src={site.instagram.images[0]} /></div>
          <div><p>Check more of my<br />recent work on</p><h2>Instagram</h2></div>
        </div>
        <div className="feature"><Photo src={site.instagram.images[1]} i={4} /><h2>{site.instagram.handle}</h2></div>
      </section>

      <section className="lists">
        {(Object.keys(lists) as (keyof typeof lists)[]).map((k, n) => (
          <button key={k} className={k === tab ? "head on" : "head"} onClick={() => setTab(k)}>
            <span style={{ order: n }}>{k}</span><span>{two(lists[k].length)}</span>
          </button>
        ))}
        <ol>{lists[tab].map(([a, b], i) => <li key={a}><span>{two(i + 1)}</span><span>{a}</span><span>{b}</span></li>)}</ol>
      </section>

      <section className="split about">
        <div className="feature"><Photo src={site.portrait} i={3} /><small>{time} — Bengaluru</small></div>
        <div className="bio"><p>{site.bio}</p></div>
      </section>

      <section id="contact" className="split contact">
        <div className="feature"><Photo src={site.contact.image} i={2} /></div>
        <div className="details">
          <address><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a><br /><br />{site.contact.links.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n}</a>)}</address>
          <a className="message" href={`mailto:${site.contact.email}`}>Drop a message +</a>
          <h2>Contact</h2>
        </div>
      </section>
    </main>
  );
}
