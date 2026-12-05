import { useRef } from "react";
import useReveal from "../../hooks/useReveal";
import { education } from "../../data/portfolio";
import SectionHead, { Em } from "../ui/SectionHead";

export default function Education() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section ref={root} className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
      <SectionHead index="03" label="/education">
        Education and <Em>certificates</Em>
      </SectionHead>

      <ol className="relative mt-14 ml-2 space-y-10 border-l border-line-strong pl-8 sm:pl-12">
        {education.map((item) => (
          <li key={item.title} className="reveal relative">
            <span
              aria-hidden="true"
              className="absolute -left-[41px] top-2 size-3 rounded-full border-2 border-accent bg-bg sm:-left-[57px]"
            />
            <p className="font-mono text-xs uppercase tracking-widest text-accent">{item.period}</p>
            <p className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{item.title}</p>
            <p className="mt-1 text-soft">{item.place}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
