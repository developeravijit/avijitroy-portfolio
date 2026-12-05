import { useRef } from "react";
import useReveal from "../../hooks/useReveal";
import { experience } from "../../data/portfolio";
import SectionHead, { Em } from "../ui/SectionHead";
import Card from "../ui/Card";

export default function Experience() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section ref={root} id="experience" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead index="02" label="/experience">
        Where I have <Em>shipped</Em>
      </SectionHead>

      <div className="mt-14 space-y-4">
        {experience.map((job) => (
          <Card key={job.title + job.company} className="reveal p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest text-muted">
              <span className="text-accent">{job.company}</span>
              <span>{job.period}</span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink">{job.title}</h3>
            <ul className="mt-5 space-y-3 text-[15px] text-soft">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
