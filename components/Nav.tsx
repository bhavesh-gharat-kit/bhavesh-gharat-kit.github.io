"use client";
import { useState } from "react";

const links = [["About", "/#about"], ["Experience", "/#experience"], ["Incident", "/#case-study"], ["Projects", "/#projects"], ["Skills", "/#skills"], ["Credentials", "/#credentials"], ["Contact", "/#contact"]];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <a href="#top" className="font-mono text-sm text-white">bhavesh<span className="text-accent">@</span>portfolio:~$</a>
        <ul className="hidden gap-6 text-sm md:flex">
          {links.map(([l, h]) => (<li key={h}><a href={h} className="text-slate-400 transition hover:text-accent">{l}</a></li>))}
        </ul>
        <button className="rounded border border-line px-3 py-1 text-sm md:hidden" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-line bg-bg px-4 py-2 md:hidden">
          {links.map(([l, h]) => (<li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-2 text-slate-300">{l}</a></li>))}
        </ul>
      )}
    </header>
  );
}
