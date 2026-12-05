import { useRef } from "react";
import useReveal from "../../hooks/useReveal";
import { skillGroups } from "../../data/portfolio";
import Card from "../ui/Card";
import SectionHead, { Em } from "../ui/SectionHead";
import { Check } from "../ui/Icons";

const spans = [
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-4",
];

export default function Stack() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section ref={root} id="stack" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead index="01" label="/stack">
        The tools I reach for, and <Em>what I do</Em> with them
      </SectionHead>

      <div className="mt-14 grid gap-4 md:grid-cols-6">
        {skillGroups.map((group, i) => (
          <Card tilt key={group.title} className={`reveal flex flex-col p-7 sm:p-8 ${spans[i % spans.length]}`}>
            <div className="flex items-start justify-between">
              <span className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-xs text-accent">
                {group.endpoint}
              </span>
              <span className="font-display text-5xl font-bold leading-none tracking-tighter text-white/[0.07] transition-colors duration-300 group-hover/card:text-accent/30">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-8 font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.7rem]">
              {group.title}
            </h3>
            <ul className="mt-5 space-y-3">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-soft">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
