"use client";
import { ComponentProps, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, Variants, MotionProps } from "framer-motion";

// ---------- Register GSAP plugins ----------
gsap.registerPlugin(ScrollTrigger);

// =============================================
// 1. RevealText (Framer Motion, viewport‑triggered)
// =============================================

type SplitType = "chars" | "words" | "lines";
type RevealTextProps = {
  type?: SplitType;
  variants?: Variants;
  motionProps?: MotionProps;
  className?: string;
  children: string;
} & Omit<ComponentProps<"div">, "children">;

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
  const chunks = useMemo(() => {
    if (type === "chars") return children.split("");
    if (type === "words") return children.split(" ");
    return children.split("\n").filter((line) => line.length > 0);
  }, [children, type]);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: type === "chars" ? 0.05 : type === "words" ? 0.2 : 0.4,
      },
    },
  };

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
          flexDirection: type === "lines" ? "column" : "row",
        }}
      >
        {chunks.map((chunk, index) => {
          const isLine = type === "lines";
          const content =
            type === "words" && index < chunks.length - 1 ? chunk + " " : chunk;
          return (
            <motion.span
              key={index}
              variants={childVariants}
              style={{
                display: isLine ? "block" : "inline-block",
                whiteSpace: isLine ? "normal" : "pre-wrap",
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

// =============================================
// 2. DrawLineText (GSAP + ScrollTrigger, viewport‑triggered)
// =============================================
type DrawTextProps = {
  afterFill?: boolean;
  color?: string;
  fontSize?: number;
  letterSpacing?: number;
  oneByOne?: boolean;
  strokeWidth?: number;
  text: string;
  wordSpacing?: number;
  /** ScrollTrigger configuration (use `once: true` for single play) */
  scrollTrigger?: any; // Changed from gsap.plugins.ScrollTriggerVars to avoid TS export errors
} & ComponentProps<"svg">;

export const DrawLineText = ({
  text,
  oneByOne = true,
  afterFill = true,
  color = "black",
  fontSize = 40,
  wordSpacing = 10,
  strokeWidth = 1,
  letterSpacing = 0,
  scrollTrigger = {}, // defaults: play on enter, once
  ...props
}: DrawTextProps) => {
  const wrapperRef = useRef<SVGSVGElement | null>(null);
  const [textDimension, setTextDimension] = useState<{
    height: number;
    width: number;
  }>({ height: 0, width: 0 });

  useGSAP(
    () => {
      const wrapperChildren = wrapperRef.current?.children;
      if (!wrapperChildren) return;

      const children = Array.from(wrapperChildren) as SVGTextElement[];

      // --- measure and set dash offsets ---
      let totalWidth = 0;
      let maxHeight = 0;

      children.forEach((el, index) => {
        el.setAttribute("x", totalWidth + "px");
        const rect = el.getBoundingClientRect();
        const elementWidth = rect.width;
        const elementHeight = rect.height;

        if (elementHeight > maxHeight) maxHeight = elementHeight;

        totalWidth +=
          (elementWidth === 0 ? wordSpacing : elementWidth) +
          (index < children.length - 1 ? letterSpacing : 0);

        const length = el.getComputedTextLength() * 8;
        el.style.strokeDasharray = length + "px";
        el.style.strokeDashoffset = length + "px";
      });

      setTextDimension({ width: totalWidth, height: maxHeight });

      const textChildren = children.filter(
        (el) => el.getBoundingClientRect().width !== 0,
      );

      // --- build timeline ---
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top 80%", // when 80% of the element is visible
          toggleActions: "play none none none",
          once: true, // play only first time
          ...scrollTrigger,
        },
      });

      tl.to(textChildren, {
        strokeDashoffset: 0,
        duration: 2.5,
        ease: "linear",
        stagger: oneByOne ? 0.8 : 0,
      });

      if (afterFill) {
        tl.to(textChildren, {
          fillOpacity: 1,
          duration: 0.6,
          ease: "power4.in",
          stagger: { amount: 0.2, from: "center" },
        });
      }
    },
    { scope: wrapperRef, dependencies: [text] },
  );

  return (
    <svg
      {...props}
      ref={wrapperRef}
      style={{
        userSelect: "none",
        width: textDimension.width + "px",
        height: textDimension.height * 1.03 + "px",
        ...props.style,
      }}
    >
      {text.split("").map((char, i) => (
        <text
          key={i}
          style={{
            stroke: color,
            fill: color,
            fillOpacity: 0,
            fontSize: fontSize,
            strokeWidth: `${strokeWidth}px`,
          }}
          y={fontSize}
        >
          {char}
        </text>
      ))}
    </svg>
  );
};
