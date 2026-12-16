import { Zap } from "lucide-react";
import { Section, SectionHeading, SecondaryButton } from "@/components/ui/primitives";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/shared/ProjectCard";

// Our own products that are not already shown in "Recently shipped".
export default function ProductsShowcase() {
  const products = projects
    .filter((p) => p.poweredByLexical && !p.featured)
    .slice(0, 3);

  return (
    <Section className="border-t border-line">
      <div className="rounded-[2rem] border border-lexical-orange/30 bg-panel p-6 sm:p-10">
        <SectionHeading
          eyebrow="Powered by Lexical Software"
          title="Products we build and run ourselves"
          description="Besides client work, we design and operate our own platforms. They are proof that we can take an idea from zero to live."
          align="center"
        />
        <div className="mt-12 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <SecondaryButton href="/portfolio">
            <Zap className="h-4 w-4 text-lexical-orange" />
            See all our work
          </SecondaryButton>
        </div>
      </div>
    </Section>
  );
}