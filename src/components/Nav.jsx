import { identity, nav } from "../data/content";

export default function Nav() {
  return (
    <nav className="flex items-center justify-between border border-border rounded-md bg-panel px-4 py-3">
      <a href="#home" className="flex items-center gap-3 group">
        <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border-2 bg-bg text-accent text-sm font-bold">
          {identity.initials}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-semibold text-text">{identity.name}</span>
          <span className="text-[10px] text-dim">{identity.role}</span>
        </span>
      </a>

      <ul className="hidden sm:flex items-center gap-5 text-[11px] uppercase tracking-[0.5px]">
        {nav.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="text-muted hover:text-accent transition-colors"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
