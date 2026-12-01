import Image from "next/image";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/**
 * The RightNow Tech logo (clock + arrow mark with the wordmark).
 * `logo.png` has navy lettering for light backgrounds; `logo-on-dark.png`
 * swaps the navy for white. Callers size it via `className` (height).
 */
export function Logo({
  onDark = false,
  className,
}: {
  onDark?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={onDark ? "/media/brand/logo-on-dark.png" : "/media/brand/logo.png"}
      alt={site.legalName}
      width={640}
      height={515}
      priority
      className={cn("block h-10 w-auto select-none", className)}
    />
  );
}
