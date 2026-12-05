import { profile } from "../../data/portfolio";
import { ArrowUp } from "../ui/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:px-8">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
        <span className="hidden md:block">React · Tailwind CSS · GSAP · Node.js · Express · MongoDB · MySQL</span>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-soft transition-colors hover:border-line-strong hover:text-ink"
        >
          Back to top
          <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
