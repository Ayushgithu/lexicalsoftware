import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import AvailabilityBadge from "@/components/shared/AvailabilityBadge";
import { PrimaryButton } from "@/components/ui/primitives";
import { projects } from "@/data/projects";
import { team } from "@/data/team";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

// Animated headline: each word slides up from behind a mask.
function Words({
  text,
  start = 0,
  className,
}: {
  text: string;
  start?: number;
  className?: string;
}) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <span
            className={cn("inline-block animate-word-rise", className)}
            style={{ animationDelay: `${(start + i) * 90}ms` }}
          >
            {word}
          </span>
        </span>
      ))}
    </>
  );
}

function Frame({
  src,
  alt,
  label,
  className,
  delay,
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
  delay?: string;
}) {
  return (
    <div
      className={cn(
        "animate-float-slow overflow-hidden rounded-2xl border border-panel-border bg-panel shadow-2xl shadow-slate-900/15 motion-reduce:animate-none",
        className
      )}
      style={{ animationDelay: delay }}
    >
      <div className="flex items-center gap-2 border-b border-line bg-base px-3.5 py-2.5">
        <span className="h-2 w-2 rounded-full bg-lexical-orange" />
        <span className="h-2 w-2 rounded-full bg-ink-dim/60" />
        <span className="h-2 w-2 rounded-full bg-ink-dim/60" />
        <span className="ml-2 truncate font-mono text-[10px] text-ink-dim">
          {label}
        </span>
      </div>
      <Image
        src={src}
        alt={alt}
        width={900}
        height={520}
        priority
        className="h-auto w-full"
      />
    </div>
  );
}

export default function Hero() {
  const waNumber = siteConfig.phone.replace(/\D/g, "");

  const stats = [
    { value: `${projects.length}`, label: "Live projects" },
    { value: `${team.length}`, label: "Team members" },
    { value: "< 1 day", label: "Reply time" },
  ];

  return (
    <section className="bg-grid relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-28 lg:pt-16">
        {/* Left */}
        <div>
          <div
            className="will-fade-up flex flex-wrap items-center gap-3"
            style={{ animationDelay: "0ms" }}
          >
            <AvailabilityBadge />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-dim">
              Gurugram, India
            </span>
          </div>

          <h1 className="mt-6 font-display text-5xl font-700 leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            <Words text="We build websites" />
            <br />
            <Words text="& apps people" start={3} />
            <br />
            <Words text="love to use." start={5} className="text-lexical-orange" />
          </h1>

          <p
            className="will-fade-up mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            style={{ animationDelay: "500ms" }}
          >
            Fast, friendly and fairly priced. From clinics to cyber cafes, we
            turn your idea into a website or app that works, and we stay with
            you after launch.
          </p>

          <div
            className="will-fade-up mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "620ms" }}
          >
            <PrimaryButton href="/contact">Get a Free Quote</PrimaryButton>
            <a
              href={`https://wa.me/${waNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-panel-border bg-panel px-6 py-3.5 font-display text-sm font-600 text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-status-green hover:text-status-green"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          <ul
            className="will-fade-up mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted"
            style={{ animationDelay: "720ms" }}
          >
            {["Transparent pricing", "You own the code", "Support after launch"].map(
              (t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-lexical-orange" />
                  {t}
                </li>
              )
            )}
          </ul>

          <div
            className="will-fade-up mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6"
            style={{ animationDelay: "820ms" }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-700 text-ink">
                  {s.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-dim">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: floating real projects */}
        <div
          className="will-fade-up relative mx-auto w-full max-w-xl"
          style={{ animationDelay: "300ms" }}
        >
          <Frame
            src="/images/projects/the-aaruh.webp"
            alt="The Aaruh store"
            label="theaaruh.in"
            className="relative z-10 w-[88%] -rotate-2"
          />
          <Frame
            src="/images/projects/qrtoprint.webp"
            alt="QRtoPrint software"
            label="qr.lexicalsoftware.in"
            delay="1.2s"
            className="relative z-20 -mt-10 ml-auto w-[68%] rotate-3 sm:-mt-14"
          />
          <Link
            href="/portfolio"
            className="absolute -bottom-4 left-2 z-30 inline-flex items-center gap-2 rounded-full bg-lexical-orange px-5 py-2.5 font-display text-sm font-700 text-onaccent shadow-xl shadow-blue-500/30 transition-transform hover:-translate-y-0.5"
          >
            See live work
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}