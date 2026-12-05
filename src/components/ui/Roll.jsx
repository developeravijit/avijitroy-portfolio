/** Text that rolls up on hover. The parent must have the `group/roll` class. */
export default function Roll({ children }) {
  return (
    <span className="relative inline-flex overflow-hidden align-middle leading-[1.25]">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover/roll:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover/roll:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}
