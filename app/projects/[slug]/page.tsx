import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";
import { RoleGrid, FlowSteps, StatePipeline, RuleBox, LayerDiagram } from "@/components/case/Diagrams";
import Icon from "@/components/case/Icon";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCaseStudy(params.slug);
  if (!c) return {};
  return { title: `${c.name} | Bhavesh Gharat`, description: c.tagline };
}

const Block = ({ kicker, title, children }: { kicker: string; title: string; children: React.ReactNode }) => (
  <section className="mt-14">
    <p className="h2">{kicker}</p>
    <h2 className="h3">{title}</h2>
    {children}
  </section>
);

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  if (!c) notFound();
  const i = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(i + 1) % caseStudies.length];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <Link href="/#projects" className="text-sm text-slate-400 hover:text-accent">← All projects</Link>
          <Link href="/" className="font-mono text-sm text-white">bhavesh<span className="text-accent">@</span>portfolio:~$</Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-20 pt-28">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip">{c.kind}</span>
          {c.inDevelopment && <span className="chip border-warn/40 text-warn">In development</span>}
          <span className="chip">Solo project</span>
        </div>
        <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{c.name}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">{c.tagline}</p>

        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          {[["My role", c.role], ["Status", c.status], ["Stack", c.stack.join(", ")]].map(([k, v]) => (
            <div key={k} className="card p-4">
              <dt className="font-mono text-xs uppercase text-accent">{k}</dt>
              <dd className="mt-1 text-sm text-slate-300">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {c.stats.map((s) => (
            <div key={s.l} className="card p-4">
              <div className="font-mono text-2xl font-semibold text-accent">{s.v}</div>
              <div className="mt-1 text-xs text-slate-400">{s.l}</div>
            </div>
          ))}
        </div>

        {c.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {c.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-bg hover:opacity-90">{l.label} ↗</a>
            ))}
          </div>
        )}
        {c.privateNote && <p className={`mt-4 text-sm ${c.inDevelopment ? "rounded-lg border border-warn/30 bg-warn/5 p-3 text-slate-300" : "text-slate-500"}`}>{c.privateNote}</p>}

        <Block kicker="01 / the problem" title="What it solves and for whom">
          <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-slate-400">{c.problem.map((p) => <p key={p}>{p}</p>)}</div>
          <div className="card mt-6 flex gap-3 p-4 text-sm text-slate-300">
            <Icon name="users" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <p><span className="font-semibold text-white">Who uses it: </span>{c.audience}</p>
          </div>
        </Block>

        <Block kicker="02 / roles" title="Who does what">
          <RoleGrid roles={c.roles} />
        </Block>

        <Block kicker="03 / how it works" title="The flow">
          {c.flows.map((f) => <FlowSteps key={f.title} flow={f} />)}
          {c.states?.map((g) => <StatePipeline key={g.title} group={g} />)}
          {c.rules?.map((r) => <RuleBox key={r.title} rule={r} />)}
        </Block>

        <Block kicker="04 / features" title={c.inDevelopment ? "What it will do" : "What I built"}>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {c.features.map((f) => (
              <div key={f.title} className="card flex gap-3 p-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent"><Icon name={f.icon} /></span>
                <div>
                  <h3 className="font-semibold text-white">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block kicker="05 / architecture" title="How it is put together">
          <LayerDiagram layers={c.architecture} />
        </Block>

        <Block kicker="06 / security" title={c.inDevelopment ? "Design principles" : "How it is protected"}>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {c.security.map((s) => (
              <div key={s.title} className="card p-4">
                <h3 className="flex items-center gap-2 font-semibold text-white"><Icon name="shield" className="h-4 w-4 text-accent" />{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block kicker="07 / challenges" title={c.inDevelopment ? "What I am working through" : "What was hard"}>
          <div className="mt-6 space-y-3">
            {c.challenges.map((h) => (
              <div key={h.title} className="card p-4">
                <h3 className="font-semibold text-white">{h.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{h.desc}</p>
              </div>
            ))}
          </div>
        </Block>

        <nav className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
          <Link href="/#projects" className="text-sm text-slate-400 hover:text-accent">← Back to all projects</Link>
          {next.slug !== c.slug && <Link href={`/projects/${next.slug}/`} className="text-sm text-accent hover:underline">Next: {next.name} →</Link>}
        </nav>
      </main>
    </>
  );
}
