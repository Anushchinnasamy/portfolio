import { skillGroups } from "../data/content";
import Panel from "./Panel";
import SectionLabel from "./SectionLabel";

export default function Skills() {
  return (
    <section id="skills">
      <SectionLabel>Technical Skills</SectionLabel>
      <Panel className="p-4 flex flex-col gap-4">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.5px] text-dim mb-2">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-border-2 px-2 py-1 text-[11px] text-text"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </Panel>
    </section>
  );
}
