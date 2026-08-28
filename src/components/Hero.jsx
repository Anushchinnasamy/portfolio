import { identity, infoPanel, bootLines } from "../data/content";
import Panel from "./Panel";

export default function Hero() {
  return (
    <section id="home" className="flex flex-col gap-6">
      <Panel className="p-4">
        <div aria-hidden="true" className="flex flex-col gap-1 text-[11px] text-muted">
          {bootLines.map((line, i) => (
            <span key={i} className={line.startsWith(">") ? "text-accent" : "text-dim"}>
              {line}
            </span>
          ))}
        </div>
      </Panel>

      <div>
        <h1 className="text-[32px] sm:text-[38px] font-bold leading-tight">
          Building Scalable Systems.
          <br />
          Powering <span className="text-accent">AI Solutions.</span>
        </h1>
        <p className="mt-4 max-w-lg text-[13px] text-muted leading-relaxed">
          {identity.sub}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href="#projects"
          className="rounded-md bg-accent px-5 py-2.5 text-[12px] font-bold text-bg hover:opacity-90 transition-opacity"
        >
          View my work
        </a>
        <a
          href="/resume.pdf"
          className="rounded-md border border-border-2 px-5 py-2.5 text-[12px] font-bold text-text hover:border-accent transition-colors"
        >
          Download CV
        </a>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Panel className="relative flex h-40 w-full sm:w-40 shrink-0 items-center justify-center overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgba(159,255,110,0.12), transparent 70%)",
            }}
          />
          <span className="relative text-4xl font-bold text-accent">
            {identity.initials}
          </span>
        </Panel>

        <Panel className="flex-1 p-4">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
            {infoPanel.map((item) => (
              <div key={item.label}>
                <dt className="text-[10px] font-bold uppercase tracking-[1px] text-dim">
                  {item.label}
                </dt>
                <dd className="text-[13px] text-text mt-0.5">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
    </section>
  );
}
