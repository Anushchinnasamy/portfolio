export default function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
      <h2 className="text-[11px] font-bold uppercase tracking-[1px] text-dim">
        {children}
      </h2>
    </div>
  );
}
