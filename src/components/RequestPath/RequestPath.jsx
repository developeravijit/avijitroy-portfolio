import { requestPath } from "../../data/portfolio";
import { ArrowRight } from "../ui/Icons";

function Track({ hidden = false }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-4 pr-4">
      {requestPath.map((step, i) => {
        const core = step === "Express routes";
        return (
          <li key={step} className="flex items-center gap-4">
            <span
              className={`flex items-center gap-3 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm ${
                core
                  ? "border-accent/50 bg-accent/10 text-accent shadow-[0_0_30px_-6px_rgb(61_219_176/0.5)]"
                  : "border-line bg-white/[0.03] text-soft"
              }`}
            >
              <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </span>
            <ArrowRight className="size-4 text-muted/60" />
          </li>
        );
      })}
    </ul>
  );
}

export default function RequestPath() {
  return (
    <section aria-label="Request path" className="relative border-y border-line bg-white/[0.015] py-10">
      <p className="mx-auto mb-6 w-full max-w-6xl px-5 font-mono text-xs uppercase tracking-[0.18em] text-muted sm:px-8">
        <span className="text-accent">●</span> Request path I build
      </p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          <Track />
          <Track hidden />
        </div>
      </div>
    </section>
  );
}
