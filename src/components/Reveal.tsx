import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Lines of a heading slide up from behind a mask, one after the other. */
export function RevealLines({
  lines,
  className,
  as: Tag = "h2",
}: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "p";
}) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <motion.span
          key={line}
          className="-mb-[0.14em] block overflow-hidden pb-[0.14em]"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          <motion.span
            className="block"
            variants={{ hidden: { y: "112%" }, shown: { y: 0 } }}
            transition={{ duration: 0.9, delay: i * 0.09, ease }}
          >
            {line}{" "}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
