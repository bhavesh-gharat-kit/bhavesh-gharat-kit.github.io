import Icon from "./Icon";
import type { Flow, Role, Layer, StateGroup, Rule } from "@/lib/caseStudies";

export function RoleGrid({ roles }: { roles: Role[] }) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {roles.map((r) => (
        <div key={r.name} className="card p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent"><Icon name={r.icon} /></span>
            <div>
              <h3 className="font-semibold text-white">{r.name}</h3>
              <p className="text-xs text-slate-500">{r.tag}</p>
            </div>
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-400">{r.can.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

export function FlowSteps({ flow }: { flow: Flow }) {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-white">{flow.title}</h3>
      <p className="mt-1 max-w-3xl text-sm text-slate-400">{flow.intro}</p>
      <ol className="mt-5">
        {flow.steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 pb-6 last:pb-0">
            {i < flow.steps.length - 1 && <span className="absolute left-5 top-10 h-[calc(100%-2.5rem)] w-px bg-line" aria-hidden="true" />}
            <span className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-bg text-accent"><Icon name={s.icon} /></span>
            <div className="card flex-1 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-slate-500">STEP {i + 1}</span>
                <span className="chip">{s.actor}</span>
              </div>
              <h4 className="mt-1 font-semibold text-white">{s.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function StatePipeline({ group }: { group: StateGroup }) {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-white">{group.title}</h3>
      <p className="mt-1 max-w-3xl text-sm text-slate-400">{group.intro}</p>
      <ol className="mt-4 flex flex-wrap items-stretch gap-y-3" aria-label={group.title}>
        {group.states.map((s, i) => (
          <li key={s.name} className="flex items-center">
            <div className="card min-w-[8.5rem] px-3 py-2">
              <div className="font-mono text-xs font-semibold text-accent">{s.name}</div>
              <div className="mt-0.5 text-xs text-slate-500">{s.note}</div>
            </div>
            {i < group.states.length - 1 && <span className="px-2 font-mono text-slate-600" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
      {group.extra && <p className="mt-3 text-sm text-slate-500">{group.extra}</p>}
    </div>
  );
}

export function RuleBox({ rule }: { rule: Rule }) {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-white">{rule.title}</h3>
      <p className="mt-1 max-w-3xl text-sm text-slate-400">{rule.intro}</p>
      <div className="card mt-4 divide-y divide-line">
        {rule.rows.map((r) => (
          <div key={r.when} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
            <span className="text-slate-300">{r.when}</span>
            <span className="font-mono text-xs font-semibold text-accent">{r.then}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LayerDiagram({ layers }: { layers: Layer[] }) {
  return (
    <div className="mt-6 space-y-2">
      {layers.map((l, i) => (
        <div key={l.label}>
          <div className="card p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white"><Icon name={l.icon} className="h-4 w-4 text-accent" />{l.label}</div>
            <div className="mt-2 flex flex-wrap gap-2">{l.items.map((x) => <span key={x} className="chip">{x}</span>)}</div>
          </div>
          {i < layers.length - 1 && <div className="py-1 text-center font-mono text-slate-600" aria-hidden="true">↓</div>}
        </div>
      ))}
    </div>
  );
}
