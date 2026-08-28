import { techStack } from "../data/content";
import Panel from "./Panel";

export default function SystemLog() {
  return (
    <Panel className="p-4">
      <div aria-hidden="true" className="text-[11px] text-dim mb-3 space-y-1">
        <p>[OK] services: online</p>
        <p>[OK] latency: nominal</p>
        <p>[OK] uptime: 99.9%</p>
      </div>
      <div className="flex flex-wrap gap-1.5 border-t border-border pt-3">
        {techStack.map((t) => (
          <span
            key={t}
            className="rounded border border-border-2 px-2 py-1 text-[10px] text-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </Panel>
  );
}
