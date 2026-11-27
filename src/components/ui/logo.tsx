import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/**
 * RightNow wordmark — a text logo with a live "status" dot.
 * TODO(brand): swap for real logo art. To use an image instead, render
 * <img src="/media/logo.svg" alt={site.name} /> here; callers size it via `className` (height).
 */
export function Logo({
  onDark = false,
  className,
}: {
  onDark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 select-none font-semibold leading-none tracking-[-0.04em]",
        className,
      )}
      style={{ color: onDark ? "#fff" : "var(--ink, #0b0b0c)" }}
      aria-label={site.name}
    >
      <span className="text-[1.35em]" aria-hidden="true">
        {site.name}
      </span>
      <span
        className="h-[0.35em] w-[0.35em] min-h-[6px] min-w-[6px] rounded-full pulse-dot"
        style={{ background: "var(--accent)" }}
        aria-hidden="true"
      />
    </span>
  );
}
