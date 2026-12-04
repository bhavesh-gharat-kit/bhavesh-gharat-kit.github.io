import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import { profile, stats, experience, caseStudy, skills, badges, certs, googleCourses } from "@/lib/data";

const Section = ({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
    <p className="h2">{kicker}</p>
    <h2 className="h3">{title}</h2>
    {children}
  </section>
);

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-10 pt-32 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-mono text-sm text-accent">Hi, I&apos;m</p>
            <h1 className="mt-2 text-4xl font-bold text-white sm:text-6xl">{profile.name}</h1>
            <p className="mt-3 text-xl text-slate-200 sm:text-2xl">{profile.role}</p>
            <p className="mt-5 max-w-2xl leading-relaxed text-slate-400">{profile.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-lg bg-accent px-5 py-2.5 font-medium text-bg hover:opacity-90">View projects</a>
              <a href="#case-study" className="rounded-lg border border-line px-5 py-2.5 text-white hover:border-accent">Incident case study</a>
              <a href="/Bhavesh_Gharat_Resume_Security.pdf" className="rounded-lg border border-line px-5 py-2.5 text-white hover:border-accent">Resume (Security)</a>
              <a href="/Bhavesh_Gharat_Resume_FullStack.pdf" className="rounded-lg border border-line px-5 py-2.5 text-white hover:border-accent">Resume (Full-Stack)</a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.jpg" alt="Bhavesh Gharat" width={220} height={220} className="mx-auto h-44 w-44 rounded-2xl border border-line object-cover sm:h-56 sm:w-56" />
        </section>

        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card p-4">
              <div className="font-mono text-2xl font-semibold text-accent">{s.value}</div>
              <div className="mt-1 text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>

        <Section id="about" kicker="01 / about" title="Developer who also defends">
          <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-slate-400">
            <p>I&apos;m a full-stack developer and team lead at <a className="text-accent hover:underline" href={profile.company} target="_blank" rel="noopener noreferrer">Kumarinfotech</a>. I build client applications in Next.js, Node.js and PHP, and I run the Linux servers they are deployed on.</p>
            <p>That second part is what drives my interest in security. When ransomware hit five of our production servers through a real exploit, I investigated it myself, refused to pay, and rebuilt everything, and I now build every server with that experience in mind.</p>
            <p>I&apos;m looking for a role in application security, DevSecOps or security engineering, or a full-stack role where security is taken seriously. Based in Mumbai, open to Indian cities.</p>
          </div>
        </Section>

        <Section id="experience" kicker="02 / experience" title="Where I've worked">
          <ol className="mt-8 space-y-8 border-l border-line pl-6">
            {experience.map((e) => (
              <li key={e.title} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold text-white">{e.title}</h3>
                  <span className="font-mono text-xs text-slate-500">{e.period}</span>
                </div>
                <p className="text-sm text-accent">{e.org}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-400">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="case-study" kicker="03 / case study" title={caseStudy.title}>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {caseStudy.facts.map((f) => (
              <div key={f.k} className="card border-warn/30 p-4">
                <div className="font-mono text-xs uppercase text-warn">{f.k}</div>
                <div className="mt-1 text-sm text-white">{f.v}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {caseStudy.steps.map((s) => (
              <div key={s.h} className="card p-5">
                <h3 className="font-semibold text-white">{s.h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.p}</p>
              </div>
            ))}
          </div>
          <div className="card mt-4 p-5">
            <h3 className="font-semibold text-white">What I took away</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-400">{caseStudy.lessons.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        </Section>

        <Section id="projects" kicker="04 / projects" title="Things I've built">
          <Projects />
        </Section>

        <Section id="skills" kicker="05 / skills" title="Tools I work with">
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group} className="card p-5">
                <h3 className="font-semibold text-white">{g.group}</h3>
                <div className="mt-3 flex flex-wrap gap-2">{g.items.map((i) => <span key={i} className="chip">{i}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="credentials" kicker="06 / credentials" title="Badges & certificates">
          <p className="mt-3 text-sm text-slate-400">
            Verified badges from <a className="text-accent hover:underline" href={profile.credly} target="_blank" rel="noopener noreferrer">Credly</a>.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {badges.map((b) => (
              <a key={b.url} href={b.url} target="_blank" rel="noopener noreferrer" className="card flex flex-col p-5 transition hover:border-accent/50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.img} alt={`${b.name} badge`} width={96} height={96} loading="lazy" className="h-24 w-24" />
                <h3 className="mt-3 text-sm font-semibold text-white">{b.name}</h3>
                <p className="text-xs text-slate-500">{b.issuer} · {b.date}</p>
                <div className="mt-2 flex flex-wrap gap-1">{b.skills.slice(0, 4).map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </a>
            ))}
          </div>
          <h3 className="mt-10 font-semibold text-white">Google Cybersecurity Professional Certificate: 8 courses</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {googleCourses.map((c) => (
              <li key={c.name}><a href={c.img} target="_blank" rel="noopener noreferrer" className="card block px-4 py-3 text-sm text-slate-300 transition hover:border-accent/50 hover:text-white">{c.name} <span className="text-accent">↗</span></a></li>
            ))}
          </ul>
          <h3 className="mt-10 font-semibold text-white">Government & skilling certificates</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {certs.map((c) => (
              <a key={c.name} href={c.img} target="_blank" rel="noopener noreferrer" className="card overflow-hidden transition hover:border-accent/50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt={c.name} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
                <div className="p-4"><div className="text-sm font-semibold text-white">{c.name}</div><div className="text-xs text-slate-500">{c.issuer}</div></div>
              </a>
            ))}
          </div>
        </Section>

        <Section id="contact" kicker="07 / contact" title="Let's talk">
          <p className="mt-3 max-w-xl text-slate-400">Open to security engineering, AppSec, DevSecOps and full-stack roles. The quickest way to reach me is email or phone.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[["Email", profile.email, `mailto:${profile.email}`], ["Phone", profile.phone, `tel:${profile.phone.replace(/\s/g, "")}`], ["GitHub", "bhavesh-gharat-kit", profile.github], ["LinkedIn", "in/13jagadish10", profile.linkedin], ["Credly", "bhavesh-gharat", profile.credly]].map(([k, v, h]) => (
              <a key={k} href={h} className="card p-4 transition hover:border-accent/50">
                <div className="font-mono text-xs uppercase text-accent">{k}</div>
                <div className="mt-1 break-all text-sm text-white">{v}</div>
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">{profile.location}</p>
        </Section>
      </main>
      <footer className="border-t border-line py-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} Bhavesh Gharat</footer>
    </>
  );
}
