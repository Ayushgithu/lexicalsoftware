import { cn } from "@/lib/utils";

/**
 * Infinite horizontal scroller. Children are rendered twice so the loop is
 * seamless. Pauses on hover; stops for reduced-motion users via globals.css.
 */
export default function Marquee({
  children,
  className,
  speed = "38s",
}: {
  children: React.ReactNode;
  className?: string;
  speed?: string;
}) {
  return (
    <div className={cn("marquee-pause mask-fade-x overflow-hidden", className)}>
      <div
        className="animate-marquee flex w-max items-center gap-10 motion-reduce:animate-none"
        style={{ animationDuration: speed }}
      >
        <div className="flex shrink-0 items-center gap-10">{children}</div>
        <div className="flex shrink-0 items-center gap-10" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}