import Link from "next/link";
import { projects } from "@/data/projects";
import Marquee from "@/components/shared/Marquee";

export default function LiveWorkStrip() {
  return (
    <div className="border-y border-line bg-panel py-5">
      <Marquee speed="45s">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/portfolio/${p.slug}`}
            className="flex items-center gap-10 whitespace-nowrap font-display text-xl font-600 text-ink-muted transition-colors hover:text-lexical-orange sm:text-2xl"
          >
            {p.name}
            <span className="text-lexical-orange">✦</span>
          </Link>
        ))}
      </Marquee>
    </div>
  );
}