"use client";

// src/component/Projects.jsx   |   npm install motion ogl
import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import Lightfall from "./Effect/Lightfall";

// Dummy data. `flow` = request path through the app, `image` = optional screenshot URL
const PROJECTS = [
  { title: "ShopSphere", year: "2026", colors: ["#FF6A00", "#FF2D9B"],
    summary: "An online store with cart, payments and an admin dashboard.",
    stack: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    flow: ["Next.js storefront", "Express API", "Stripe checkout", "MongoDB"], image: "", live: "#", code: "#" },
  { title: "ChatPulse", year: "2025", colors: ["#7C3AED", "#22D3EE"],
    summary: "Real-time team chat with rooms, typing indicators and history.",
    stack: ["React", "Socket.io", "Express"],
    flow: ["React client", "Socket.io", "Express server", "Message store"], image: "", live: "#", code: "#" },
  { title: "TaskOrbit", year: "2025", colors: ["#C084FC", "#FF6A8B"],
    summary: "A task board that keeps working when the connection drops.",
    stack: ["React", "Zustand", "IndexedDB"],
    flow: ["Drag and drop UI", "Zustand store", "IndexedDB", "Sync queue"], image: "", live: "#", code: "#" },
  { title: "AuthKit API", year: "2024", colors: ["#22D3EE", "#5227FF"],
    summary: "A login service with refresh tokens, roles and rate limiting.",
    stack: ["Node.js", "PostgreSQL", "Redis"],
    flow: ["Client request", "Rate limiter", "Auth service", "PostgreSQL"], image: "", live: "#", code: "#" },
];

const LIGHT_COLORS = ["#A6C8FF", "#5227FF", "#FF9FFC"];

function XRay({ project }) {
  const [from, to] = project.colors;
  const ref = useRef(null);
  const sweep = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const x = useMotionValue(100);
  const clip = useMotionTemplate`inset(0 0 0 ${x}%)`;
  const left = useMotionTemplate`${x}%`;

  // The beam sweeps in once, which shows people it can be dragged
  useEffect(() => {
    if (!inView) return;
    sweep.current = animate(x, 55, { duration: reduce ? 0 : 1.4, ease: "easeInOut" });
    return () => sweep.current.stop();
  }, [inView, reduce, x]);

  return (
    <div ref={ref} className="relative h-80 overflow-hidden rounded-3xl border border-white/15 bg-[#080326] focus-within:ring-2 focus-within:ring-white md:h-[420px]">
      {project.image ? (
        <img src={project.image} alt={`${project.title} screenshot`} className="h-full w-full object-cover object-left-top" />
      ) : (
        <div aria-hidden="true" className="h-full p-5 md:p-8" style={{ background: `radial-gradient(circle at 20% 0%, ${from}66, transparent 65%)` }}>
          <div className="h-4 w-1/3 rounded-full bg-white/70" />
          <div className="mt-6 grid w-3/5 grid-cols-2 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-24 rounded-xl md:h-32" style={{ background: `linear-gradient(135deg, ${from}aa, ${to}44)` }} />
            ))}
          </div>
        </div>
      )}

      <motion.div className="absolute inset-0 flex flex-col justify-center bg-[#050120]"
        style={{ clipPath: clip, backgroundImage: `linear-gradient(${to}22 1px, transparent 1px), linear-gradient(90deg, ${to}22 1px, transparent 1px)`, backgroundSize: "28px 28px" }}>
        <ol className="ml-auto w-[45%] min-w-36 pr-3 md:pr-10">
          {project.flow.map((step, i) => (
            <li key={step}>
              {i > 0 && <span aria-hidden="true" className="mx-auto block h-5 w-px" style={{ background: to }} />}
              <div className="rounded-lg border bg-[#050120] px-2 py-2 text-center font-mono text-xs md:text-sm" style={{ borderColor: to }}>{step}</div>
            </li>
          ))}
        </ol>
      </motion.div>

      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
        style={{ left, boxShadow: `0 0 24px 6px ${from}` }}>
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white font-bold text-black">⇆</span>
      </motion.div>

      <input type="range" min="0" max="100" defaultValue="55"
        aria-label={`Reveal how ${project.title} works`}
        onChange={(e) => { sweep.current?.stop(); x.set(Number(e.target.value)); }}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" style={{ touchAction: "pan-y" }} />
    </div>
  );
}

export default function Projects({ withBackground = true }) {
  const reduce = useReducedMotion();

  return (
    <section id="projects" className="relative isolate min-h-screen bg-[#03001c] text-white">
      {withBackground && !reduce && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 opacity-30">
          <Lightfall colors={LIGHT_COLORS} dpr={1} mouseInteraction={false} />
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 pb-32 pt-28 sm:px-6">
        <h1 className="w-fit bg-gradient-to-r from-orange-400 via-pink-400 to-cyan-400 bg-clip-text pb-2 text-5xl font-extrabold text-transparent md:text-8xl">
          Projects
        </h1>
        <p className="mt-3 text-slate-300">Drag the light across a project to see how it works.</p>

        {PROJECTS.map((p, i) => (
          <article key={p.title} className="mt-20 grid items-center gap-6 md:mt-32 md:grid-cols-12 md:gap-10">
            <div className={`md:col-span-8 ${i % 2 ? "md:order-2" : ""}`}>
              <XRay project={p} />
            </div>
            <div className="md:col-span-4">
              <p className="font-mono text-sm text-purple-300">{p.year}</p>
              <h2 className="mt-1 w-fit bg-clip-text text-4xl font-extrabold text-transparent"
                style={{ backgroundImage: `linear-gradient(90deg, ${p.colors[0]}, ${p.colors[1]})` }}>
                {p.title}
              </h2>
              <p className="mt-3 leading-relaxed text-slate-300">{p.summary}</p>
              <p className="mt-3 font-mono text-sm text-slate-400">{p.stack.join(", ")}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
                <a href={p.live} className="rounded-xl bg-gradient-to-r from-orange-600 to-pink-600 px-5 py-3">Open live site</a>
                <a href={p.code} className="rounded-xl border border-white/25 px-5 py-3 hover:bg-white/10">View source</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}