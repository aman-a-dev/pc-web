"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Laptop,
  Cpu,
  Monitor,
  Battery,
  Wifi,
  HardDrive,
  Sparkles,
  Zap,
} from "lucide-react";

const brands = [
  { name: "Intel Evo", icon: Cpu },
  { name: "NVIDIA Studio", icon: Monitor },
  { name: "Thunderbolt 4", icon: Zap },
  { name: "Wi-Fi 7", icon: Wifi },
  { name: "100Wh Battery", icon: Battery },
  { name: "PCIe Gen 4", icon: HardDrive },
  { name: "OLED Display", icon: Laptop },
  { name: "AI Boost", icon: Sparkles },
];

function MarqueeRow({
  direction,
  speed = 30,
}: {
  direction: "left" | "right";
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const velocity = useSpring(
    useTransform(scrollY, (latest) => {
      const diff = latest - (scrollY.getPrevious() || 0);
      return diff * 0.5;
    }),
    { stiffness: 100, damping: 30 },
  );

  const x = useTransform(
    scrollY,
    [0, 1000],
    direction === "left" ? [0, -200] : [-200, 0],
  );

  const items = [...brands, ...brands, ...brands];

  return (
    <div className="relative flex overflow-hidden py-4">
      <motion.div
        ref={ref}
        style={{ x }}
        animate={{
          x:
            direction === "left"
              ? [0, -50 * brands.length]
              : [-50 * brands.length, 0],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
        className="flex gap-8"
      >
        {items.map((brand, i) => (
          <motion.div
            key={`${brand.name}-${i}`}
            style={{ skewX: velocity }}
            className="flex shrink-0 items-center gap-3 rounded-full border border-border/50 bg-card px-6 py-3 shadow-sm"
          >
            <brand.icon className="h-5 w-5 text-primary" />
            <span className="whitespace-nowrap text-sm font-medium text-foreground">
              {brand.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function FloatingParticle({ delay }: { delay: number }) {
  return (
    <motion.div
      className="absolute h-1 w-1 rounded-full bg-primary/20"
      initial={{ opacity: 0, y: 100 }}
      animate={{
        opacity: [0, 1, 0],
        y: [-20, -200],
        x: [0, Math.random() * 100 - 50],
      }}
      transition={{
        duration: 4 + Math.random() * 4,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
      style={{
        left: `${Math.random() * 100}%`,
        top: "100%",
      }}
    />
  );
}

export default function Marquee() {
  return (
    <section className="relative w-full overflow-hidden bg-muted/20 py-24">
      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.5} />
        ))}
      </div>

      <div className="container mx-auto mb-12 max-w-7xl px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold tracking-tight text-foreground md:text-4xl"
        >
          Certified & Compatible
        </motion.h2>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-muted/20 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-muted/20 to-transparent" />

        <MarqueeRow direction="left" speed={40} />
        <MarqueeRow direction="right" speed={35} />
      </div>
    </section>
  );
}
