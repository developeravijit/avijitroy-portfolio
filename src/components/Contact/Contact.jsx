import { useRef, useState } from "react";
import useReveal from "../../hooks/useReveal";
import { contact } from "../../data/portfolio";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Phone } from "../ui/Icons";
import Card from "../ui/Card";
import { Em } from "../ui/SectionHead";
import SplitWords from "../ui/SplitWords";
import Magnetic from "../ui/Magnetic";
import Roll from "../ui/Roll";

export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  useReveal(root);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const cards = [
    { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}`, Icon: Phone },
    { label: "GitHub", value: contact.github.label, href: contact.github.href, Icon: Github, external: true },
    { label: "LinkedIn", value: contact.linkedin.label, href: contact.linkedin.href, Icon: Linkedin, external: true },
  ];

  return (
    <section ref={root} id="contact" className="relative isolate overflow-hidden border-t border-line py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 size-[640px] -translate-x-1/2 animate-drift rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute -bottom-40 right-0 size-[420px] animate-drift rounded-full bg-accent-2/15 blur-[130px] [animation-delay:-7s]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="reveal inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
          <span className="text-muted">04</span>
          <span className="h-px w-8 bg-line-strong" />
          /contact
        </p>

        <SplitWords className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,7.5vw,6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink text-balance">
          Hiring a backend developer? <Em>Send a request.</Em>
        </SplitWords>
        <p className="reveal mt-6 max-w-xl text-lg text-soft">
          I am open to full-time roles in backend and API development. I reply within one working day.
        </p>

        <div className="reveal mt-10 flex flex-wrap items-center gap-3">
          <Magnetic strength={0.2}>
            <a
              href={`mailto:${contact.email}`}
              className="group/roll group inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-7 pr-2 text-base font-semibold text-bg transition-transform active:scale-95 sm:text-lg"
            >
              <Roll>{contact.email}</Roll>
              <span className="grid size-10 place-items-center rounded-full bg-bg text-ink transition-transform duration-500 group-hover:rotate-[405deg]">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </Magnetic>
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-white/[0.06]"
            >
              {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4 text-muted" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </button>
          </Magnetic>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {cards.map(({ label, value, href, Icon, external }) => (
            <Card
              as="a"
              tilt
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="reveal group flex flex-col gap-10 p-7"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-full border border-line bg-white/[0.04] text-ink">
                  <Icon className="size-5" />
                </span>
                <ArrowUpRight className="size-5 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted">{label}</p>
                <p className="mt-1.5 break-all text-lg font-medium text-ink">{value}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
