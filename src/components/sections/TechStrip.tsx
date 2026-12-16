import Marquee from "@/components/shared/Marquee";
import TechBadge from "@/components/ui/TechBadge";

const stack = [
  "Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Supabase", "Firebase",
  "Resend", "Razorpay", "Cloudinary", "OpenCV", "Prisma", "Electron", "Google Sheets",
];

export default function TechStrip() {
  return (
    <section className="border-t border-line py-14">
      <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.2em] text-ink-dim">
        Tools we build with
      </p>
      <Marquee speed="50s">
        {stack.map((t) => (
          <TechBadge key={t} name={t} className="px-4 py-2 text-sm" />
        ))}
      </Marquee>
    </section>
  );
}