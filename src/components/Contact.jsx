import { identity } from "../data/content";
import Panel from "./Panel";

export default function Contact() {
  return (
    <section id="contact">
      <Panel className="p-5">
        <h2 className="text-[22px] font-bold text-text">
          Let's build something <span className="text-accent">together.</span>
        </h2>
        <p className="mt-2 text-[12px] text-muted">
          Open to backend and GenAI engineering roles, freelance, and collaborations.
        </p>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3 rounded-md border border-border bg-bg px-4 py-3">
          <span className="text-[12px] text-text truncate">{identity.email}</span>
          <a
            href={`mailto:${identity.email}`}
            className="sm:ml-auto shrink-0 rounded-md bg-accent px-4 py-2 text-[11px] font-bold text-bg hover:opacity-90 transition-opacity text-center"
          >
            Send message
          </a>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={`mailto:${identity.email}`}
            className="rounded border border-border-2 px-3 py-1.5 text-[11px] text-muted hover:text-accent hover:border-accent transition-colors"
          >
            Gmail
          </a>
          <a
            href={identity.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded border border-border-2 px-3 py-1.5 text-[11px] text-muted hover:text-accent hover:border-accent transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={identity.github}
            target="_blank"
            rel="noreferrer"
            className="rounded border border-border-2 px-3 py-1.5 text-[11px] text-muted hover:text-accent hover:border-accent transition-colors"
          >
            GitHub
          </a>
          {identity.leetcode && (
            <a
              href={identity.leetcode}
              target="_blank"
              rel="noreferrer"
              className="rounded border border-border-2 px-3 py-1.5 text-[11px] text-muted hover:text-accent hover:border-accent transition-colors"
            >
              LeetCode
            </a>
          )}
        </div>
      </Panel>
    </section>
  );
}
