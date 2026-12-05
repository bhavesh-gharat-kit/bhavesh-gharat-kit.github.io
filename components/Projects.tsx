"use client";
import { useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/data";

const cats = ["All", "Featured", "Security", "Full-Stack", "Tools", "IoT", "Websites"] as const;

export default function Projects() {
  const [cat, setCat] = useState<(typeof cats)[number]>("Featured");
  const list = projects.filter((p) => (cat === "All" ? true : cat === "Featured" ? p.featured : p.cat === cat));
  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Project filter">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${cat === c ? "border-accent bg-accent/10 text-accent" : "border-line text-slate-400 hover:text-white"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <article key={p.name} className="card flex flex-col p-5 transition hover:border-accent/50">
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-semibold text-white">{p.name}</h4>
              <div className="flex shrink-0 flex-col items-end gap-1"><span className="chip">{p.cat}</span>{p.badge && <span className="chip border-warn/40 text-warn">{p.badge}</span>}</div>
            </div>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            <div className="mt-4 flex items-center gap-4 text-sm">
              {p.slug && <Link href={`/projects/${p.slug}/`} className="font-medium text-accent hover:underline">Read case study →</Link>}
              {!p.slug && p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Live site ↗</a>}
              {!p.slug && p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">GitHub ↗</a>}
              {!p.slug && p.note && <span className="text-xs text-slate-500">{p.note}</span>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
