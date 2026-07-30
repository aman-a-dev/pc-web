"use client";

import { motion, Variants, MotionProps } from "framer-motion";
import { ComponentProps, useMemo } from "react";

type SplitType = "chars" | "words" | "lines";

type RevealTextProps = {
  /** How to split the text: "chars", "words", or "lines" */
  type?: SplitType;
  /** Custom variants for each chunk (overrides default) */
  variants?: Variants;
  /** Additional Framer Motion props for the container (e.g., viewport, transition) */
  motionProps?: MotionProps;
  /** CSS class name for the outer div */
  className?: string;
  /** The text to reveal */
  children: string;
} & Omit<ComponentProps<"div">, "children">;

// Default stagger and animation for each split type
const defaultVariants: Record<SplitType, Variants> = {
  chars: {
    hidden: { opacity: 0, x: 150 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  },
  words: {
    hidden: { opacity: 0, x: 150, y: -100, rotate: -80 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
  },
  lines: {
    hidden: { opacity: 0, y: "100%" },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } },
  },
};

export const RevealText = ({
  type = "chars",
  variants,
  motionProps = {},
  className = "",
  children,
  ...props
}: RevealTextProps) => {
  // Split the text based on the chosen type
  const chunks = useMemo(() => {
    if (type === "chars") return children.split("");
    if (type === "words") return children.split(" ");
    // lines: split by newline and keep non‑empty lines
    return children.split("\n").filter((line) => line.length > 0);
  }, [children, type]);

  // Container variants with staggered children
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: type === "chars" ? 0.05 : type === "words" ? 0.2 : 0.4,
      },
    },
  };

  // Merge custom variants with defaults
  const childVariants = variants || defaultVariants[type];

  return (
    <div className={className} {...props}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
        {...motionProps}
        style={{
          display: "flex",
          flexWrap: "wrap",
          // For lines we want a block layout; for words/chars we keep inline
          flexDirection: type === "lines" ? "column" : "row",
        }}
      >
        {chunks.map((chunk, index) => {
          const isLine = type === "lines";
          // For words we need to preserve spaces between words
          const content =
            type === "words" && index < chunks.length - 1 ? chunk + " " : chunk;

          return (
            <motion.span
              key={index}
              variants={childVariants}
              style={{
                display: isLine ? "block" : "inline-block",
                whiteSpace: isLine ? "normal" : "pre-wrap",
                // Add a small right margin for words to avoid crowding
                ...(type === "words" ? { marginRight: "0.2em" } : {}),
              }}
            >
              {content}
            </motion.span>
          );
        })}
      </motion.div>
    </div>
  );
};
