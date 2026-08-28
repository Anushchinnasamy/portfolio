import { caseStudies, projects } from "../data/content";
import Panel from "./Panel";
import SectionLabel from "./SectionLabel";

export default function CaseStudies() {
  return (
    <section id="about">
      <SectionLabel>Case Studies</SectionLabel>
      <div className="flex flex-col gap-4">
        {caseStudies.map((study, i) => {
          const project = projects.find((p) => p.name === study.name);

          return (
            <Panel
              as="a"
              key={study.name}
              href={project?.url ?? "#"}
              target="_blank"
              rel="noreferrer"
              className="group flex min-w-0 flex-col gap-3 overflow-hidden p-4 hover:border-accent transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {project?.tag && (
                  <span className="rounded border border-border-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.5px] text-accent">
                    {project.tag}
                  </span>
                )}
              </div>

              <h3 className="text-[14px] font-semibold text-text group-hover:text-accent transition-colors">
                {study.name}
              </h3>

              <p className="text-[12px] text-muted leading-relaxed break-words">
                {study.description}
              </p>

              <div className="mt-1 grid grid-cols-2 gap-3 border-t border-border pt-3">
                {study.results.map((r) => (
                  <div key={r.label} className="min-w-0">
                    <p className="text-[16px] font-bold text-accent break-words">{r.value}</p>
                    <p className="text-[10px] text-dim mt-0.5">{r.label}</p>
                  </div>
                ))}
              </div>
            </Panel>
          );
        })}
      </div>
    </section>
  );
}
