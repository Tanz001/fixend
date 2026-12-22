import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Centre line of the Fixend mark, as one continuous stroke. */
export const MARK_PATH =
  "M773 239H505C448 239 408 282 408 345V410C408 492 345 546 242 546C345 546 406 592 406 684V790A86 86 0 0 0 578 790V684C578 590 660 527 773 527";
export const MARK_VIEWBOX = "240 200 535 715";

type MarkProps = {
  className?: string;
  /** Draw the stroke on when it enters the viewport */
  draw?: boolean;
  delay?: number;
};

export function Mark({ className, draw = false, delay = 0 }: MarkProps) {
  const stroke = {
    d: MARK_PATH,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 74,
    strokeLinejoin: "bevel" as const,
  };
  return (
    <svg viewBox={MARK_VIEWBOX} className={cn("block", className)} aria-hidden="true">
      {draw ? (
        <motion.path
          {...stroke}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, delay, ease: [0.65, 0, 0.2, 1] }}
        />
      ) : (
        <path {...stroke} />
      )}
    </svg>
  );
}
