"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, X, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const models = [
  {
    name: "ZenBook Pro 16X",
    tag: "Our Pick",
    highlighted: true,
    specs: [
      { label: "CPU Performance", value: 95, unit: "pts" },
      { label: "GPU Render Speed", value: 92, unit: "fps" },
      { label: "Display Quality", value: 98, unit: "sRGB" },
      { label: "Battery Life", value: 88, unit: "hrs" },
      { label: "Port Selection", value: 90, unit: "score" },
    ],
  },
  {
    name: "MacBook Pro 14",
    tag: "Competitor",
    highlighted: false,
    specs: [
      { label: "CPU Performance", value: 88, unit: "pts" },
      { label: "GPU Render Speed", value: 78, unit: "fps" },
      { label: "Display Quality", value: 96, unit: "sRGB" },
      { label: "Battery Life", value: 95, unit: "hrs" },
      { label: "Port Selection", value: 65, unit: "score" },
    ],
  },
];

function AnimatedBar({
  value,
  delay,
  color,
}: {
  value: number;
  delay: number;
  color: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="h-3 w-full overflow-hidden rounded-full bg-muted">
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: `${value}%` } : { width: 0 }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full rounded-full ${color}`}
      />
    </div>
  );
}

export default function Comparison() {
  return (
    <section id="comparison" className="w-full bg-background py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <Badge variant="outline" className="mb-4">
            <Zap className="mr-1 h-3 w-3" />
            Benchmarked
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            See the Difference
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real-world performance metrics against the competition.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {models.map((model, modelIndex) => (
            <motion.div
              key={model.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: modelIndex * 0.2 }}
              className={`relative rounded-2xl border p-8 ${
                model.highlighted
                  ? "border-primary/50 bg-primary/5 shadow-lg shadow-primary/10"
                  : "border-border/50 bg-card"
              }`}
            >
              {model.highlighted && (
                <div className="absolute -top-3 left-8">
                  <Badge className="bg-primary text-primary-foreground">
                    {model.tag}
                  </Badge>
                </div>
              )}

              <div className="mb-8 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-foreground">
                  {model.name}
                </h3>
                {model.highlighted ? (
                  <Check className="h-6 w-6 text-primary" />
                ) : (
                  <X className="h-6 w-6 text-muted-foreground" />
                )}
              </div>

              <div className="space-y-6">
                {model.specs.map((spec, i) => (
                  <div key={spec.label}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {spec.label}
                      </span>
                      <span className="font-semibold text-foreground">
                        {spec.value}
                        {spec.unit}
                      </span>
                    </div>
                    <AnimatedBar
                      value={spec.value}
                      delay={i * 0.15 + modelIndex * 0.3}
                      color={
                        model.highlighted
                          ? "bg-gradient-to-r from-primary to-primary/70"
                          : "bg-muted-foreground/30"
                      }
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
