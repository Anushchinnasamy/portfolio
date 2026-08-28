import { projects } from "../data/content";
import Panel from "./Panel";
import SectionLabel from "./SectionLabel";

function Thumbnail({ image, name }) {
  if (image) {
    return (
      <div className="aspect-video w-full overflow-hidden border-b border-border bg-bg">
        <img
          src={image}
          alt={`${name} screenshot`}
          className="h-full w-full object-cover object-top grayscale-[35%] group-hover:grayscale-0 transition-[filter]"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="aspect-video w-full border-b border-border"
      style={{
        background:
          "repeating-linear-gradient(135deg, rgba(159,255,110,0.05) 0px, rgba(159,255,110,0.05) 1px, transparent 1px, transparent 10px)",
      }}
    />
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <SectionLabel>Selected Projects</SectionLabel>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, i) => (
          <Panel
            as="a"
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="group flex min-w-0 flex-col overflow-hidden hover:border-accent transition-colors"
          >
            <Thumbnail image={project.image} name={project.name} />

            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="rounded border border-border-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.5px] text-accent">
                  {project.tag}
                </span>
              </div>

              <h3 className="text-[14px] font-semibold text-text group-hover:text-accent transition-colors">
                {project.name}
              </h3>

              <p className="text-[12px] text-muted leading-relaxed break-words">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-border-2 px-1.5 py-0.5 text-[10px] text-dim"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </section>
  );
}
