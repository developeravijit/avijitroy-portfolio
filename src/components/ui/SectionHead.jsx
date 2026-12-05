export default function SectionHead({ index, label, children, className = "" }) {
  return (
    <div className={`reveal flex max-w-3xl flex-col gap-5 ${className}`}>
      <p className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
        <span className="text-muted">{index}</span>
        <span className="h-px w-8 bg-line-strong" />
        {label}
      </p>
      <h2 className="font-display text-[clamp(2.1rem,5vw,3.75rem)] font-bold leading-[1.02] tracking-tight text-ink text-balance">
        {children}
      </h2>
    </div>
  );
}

/** Editorial serif-italic accent used inside headings. */
export const Em = ({ children }) => (
  <em className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text pr-[0.06em] font-serif font-normal italic text-transparent">
    {children}
  </em>
);
