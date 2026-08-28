import { services } from "../data/content";
import Panel from "./Panel";
import SectionLabel from "./SectionLabel";

export default function Services() {
  return (
    <section>
      <SectionLabel>Services</SectionLabel>
      <Panel className="divide-y divide-border">
        {services.map((service) => (
          <div
            key={service}
            className="flex items-center justify-between px-4 py-3 text-[13px] text-text"
          >
            <span>{service}</span>
            <span aria-hidden="true" className="text-accent">
              &rarr;
            </span>
          </div>
        ))}
      </Panel>
    </section>
  );
}
