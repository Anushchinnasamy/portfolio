import { identity } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border pt-6 text-[11px] text-dim">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded border border-border-2 text-accent text-[10px] font-bold">
          {identity.initials}
        </span>
        <span>
          &copy; {year} {identity.name}. Based in India.
        </span>
      </div>

      <div className="flex items-center gap-4">
        <a
          href={identity.github}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent transition-colors"
        >
          GitHub
        </a>
        <a
          href={identity.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent transition-colors"
        >
          LinkedIn
        </a>
        {identity.leetcode && (
          <a
            href={identity.leetcode}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition-colors"
          >
            LeetCode
          </a>
        )}
        <a
          href={`mailto:${identity.email}`}
          className="hover:text-accent transition-colors"
        >
          Gmail
        </a>
      </div>
    </footer>
  );
}
