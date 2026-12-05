/**
 * Surface card with a cursor-following spotlight, the signature
 * hover treatment used across the bento grids.
 */
export default function Card({ as: Tag = "div", className = "", children, ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Tag
      onMouseMove={onMove}
      className={`group/card relative isolate overflow-hidden rounded-[28px] border border-line bg-surface/80 backdrop-blur-sm transition-colors duration-300 hover:border-line-strong ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 bg-[radial-gradient(460px_circle_at_var(--mx,50%)_var(--my,50%),rgb(61_219_176/0.13),transparent_65%)]"
      />
      {children}
    </Tag>
  );
}
