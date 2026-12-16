import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeading, SecondaryButton } from "@/components/ui/primitives";
import { services } from "@/data/services";
import { serviceIconMap } from "@/lib/icons";
import { cn } from "@/lib/utils";

export default function ServicesPreview() {
  return (
    <Section>
      <SectionHeading
        eyebrow="What we build"
        title="Everything your business needs online"
        description="Three focused services, each with clear deliverables and pricing. Mix and match based on what your project needs."
        align="center"
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {services.slice(0, 3).map((service, i) => {
          const Icon = serviceIconMap[service.icon];
          const hero = i === 0;
          return (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              className={cn(
                "group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1.5",
                hero
                  ? "border-lexical-orange bg-lexical-orange text-onaccent"
                  : "border-panel-border bg-panel hover:border-lexical-orange/60"
              )}
            >
              <div className="flex items-start justify-between">
                <span
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110",
                    hero ? "bg-base text-lexical-orange" : "bg-lexical-orange/10 text-lexical-orange"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span
                  className={cn(
                    "font-mono text-sm font-600",
                    hero ? "text-onaccent/70" : "text-ink-dim"
                  )}
                >
                  0{i + 1}
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl font-700">{service.name}</h3>
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    hero ? "text-onaccent/80" : "text-ink-muted"
                  )}
                >
                  {service.shortDescription}
                </p>
                <span
                  className={cn(
                    "mt-5 inline-flex items-center gap-1.5 font-display text-sm font-700",
                    hero ? "text-onaccent" : "text-lexical-orange"
                  )}
                >
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <SecondaryButton href="/services">View All Services</SecondaryButton>
      </div>
    </Section>
  );
}