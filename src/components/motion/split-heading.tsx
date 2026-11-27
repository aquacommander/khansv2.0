"use client";

import { motion } from "framer-motion";
import { EASE, lineReveal, viewport } from "@/lib/motion";

const lineTransition = { duration: 0.85, ease: EASE };
import { cn } from "@/lib/utils";

/**
 * Renders a heading whose lines reveal from a clipping mask.
 * Pass an array of strings — each becomes a masked line.
 *
 * The heading itself is observed (not each line): a line starts translated
 * out of its overflow-hidden mask, so it never intersects the viewport and
 * would stay hidden forever if it were the observed element.
 */
export function SplitHeading({
  lines,
  className,
  as: Tag = "h2",
}: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const MotionTag = motion[Tag];
  return (
    <MotionTag className={cn(className)} initial="hidden" whileInView="visible" viewport={viewport}>
      {lines.map((line, i) => (
        <span
          key={i}
          style={{ display: "block", overflow: "hidden", paddingBottom: "0.06em" }}
        >
          <motion.span
            style={{ display: "block", willChange: "transform" }}
            variants={lineReveal}
            transition={{ ...lineTransition, delay: i * 0.08 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
