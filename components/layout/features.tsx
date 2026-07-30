"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import {
  Keyboard,
  Wifi,
  Speaker,
  Fingerprint,
  Usb,
  Fan,
  Eye,
  BatteryCharging,
} from "lucide-react";

const features = [
  {
    icon: Keyboard,
    title: "Mechanical Keyboard",
    description:
      "1.4mm key travel with per-key RGB backlighting and anti-ghosting.",
    className: "md:col-span-2",
  },
  {
    icon: Eye,
    title: "Eye Care Display",
    description: "TÜV Rheinland certified blue light reduction.",
    className: "md:col-span-1",
  },
  {
    icon: Fan,
    title: "Vapor Chamber",
    description: "Liquid metal thermal compound keeps temps under 85°C.",
    className: "md:col-span-1",
  },
  {
    icon: Fingerprint,
    title: "Windows Hello",
    description: "IR camera + fingerprint reader for instant secure login.",
    className: "md:col-span-2",
  },
  {
    icon: Wifi,
    title: "Wi-Fi 7 Ready",
    description: "Up to 5.8Gbps wireless speeds with 6GHz band support.",
    className: "md:col-span-1",
  },
  {
    icon: Speaker,
    title: "Spatial Audio",
    description: "Six-speaker array with force-canceling woofers.",
    className: "md:col-span-1",
  },
  {
    icon: Usb,
    title: "Full I/O",
    description: "2× Thunderbolt 4, HDMI 2.1, SD Express 7.0, and 3.5mm jack.",
    className: "md:col-span-2",
  },
  {
    icon: BatteryCharging,
    title: "100W Fast Charge",
    description: "0% to 50% in 30 minutes. GaN charger included.",
    className: "md:col-span-1",
  },
];

function SpotlightCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ clientX, clientY }: React.MouseEvent) {
    if (!ref.current) return;
    const { left, top } = ref.current.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 ${feature.className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              450px circle at ${mouseX}px ${mouseY}px,
              hsl(var(--primary) / 0.15),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <feature.icon className="h-5 w-5" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-foreground">
          {feature.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="w-full bg-background py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Engineered for Excellence
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every detail refined for creators, gamers, and professionals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {features.map((feature, index) => (
            <SpotlightCard
              key={feature.title}
              feature={feature}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
