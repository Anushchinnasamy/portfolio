import { tools } from "../data/content";
import Panel from "./Panel";
import SectionLabel from "./SectionLabel";

export default function Tools() {
  return (
    <section>
      <SectionLabel>Tools I Use</SectionLabel>
      <Panel className="p-4">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
          {tools.map((tool) => (
            <li key={tool} className="flex items-center gap-2 text-[12px] text-muted">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
              {tool}
            </li>
          ))}
        </ul>
      </Panel>
    </section>
  );
}
