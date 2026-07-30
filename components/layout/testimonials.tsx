"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    id: 1,
    name: "Dawit Mekonnen",
    role: "Software Architect",
    content:
      "The ZenBook Pro cut my build times by 60%. The 4K OLED is the most color-accurate display I've used for UI design.",
    rating: 5,
    initials: "DM",
  },
  {
    id: 2,
    name: "Helen Tadesse",
    role: "Video Producer",
    content:
      "I render 4K timelines in Premiere without proxies. The vapor chamber cooling means zero throttling during exports.",
    rating: 5,
    initials: "HT",
  },
  {
    id: 3,
    name: "Yonas Bekele",
    role: "Data Scientist",
    content:
      "Training PyTorch models on the RTX 4080 is a game changer. 32GB RAM handles massive datasets without breaking a sweat.",
    rating: 5,
    initials: "YB",
  },
  {
    id: 4,
    name: "Sara Girma",
    role: "UX Designer",
    content:
      "Battery lasts through 12-hour workdays. The keyboard feel is incredible — I actually enjoy typing on this machine.",
    rating: 5,
    initials: "SG",
  },
];

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    rotateY: direction > 0 ? 25 : -25,
    scale: 0.85,
    zIndex: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    rotateY: 0,
    scale: 1,
    zIndex: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    rotateY: direction < 0 ? 25 : -25,
    scale: 0.85,
    zIndex: 0,
  }),
};

export default function Testimonials() {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonialIndex =
    ((page % testimonials.length) + testimonials.length) % testimonials.length;

  const paginate = useCallback(
    (newDirection: number) => {
      setPage([page + newDirection, newDirection]);
    },
    [page],
  );

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => paginate(1), 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, paginate]);

  return (
    <section className="relative w-full overflow-hidden bg-muted/30 py-24">
      <div className="container mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Trusted by Professionals
          </h2>
          <p className="mt-4 text-muted-foreground">
            See what creators in Ethiopia are saying.
          </p>
        </motion.div>

        <div
          className="relative mx-auto h-[380px] max-w-2xl"
          style={{ perspective: "1000px" }}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={page}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.3 },
                rotateY: { duration: 0.4 },
                scale: { duration: 0.4 },
              }}
              className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-border/50 bg-card p-8 shadow-xl md:p-12"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Quote className="mb-6 h-10 w-10 text-primary/20" />
              <div className="mb-6 flex gap-1">
                {Array.from({
                  length: testimonials[testimonialIndex].rating,
                }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="mb-8 text-center text-lg leading-relaxed text-foreground md:text-xl">
                "{testimonials[testimonialIndex].content}"
              </p>
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                    {testimonials[testimonialIndex].initials}
                  </AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="font-semibold text-foreground">
                    {testimonials[testimonialIndex].name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonials[testimonialIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute -bottom-16 left-0 right-0 flex justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => paginate(-1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage([i, i > testimonialIndex ? 1 : -1])}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === testimonialIndex
                      ? "w-8 bg-primary"
                      : "w-2 bg-primary/20 hover:bg-primary/40"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => paginate(1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
