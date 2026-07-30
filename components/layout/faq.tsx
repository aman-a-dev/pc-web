"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const faqs = [
  {
    question: "Do you offer installment payments?",
    answer:
      "Yes, we partner with local banks to offer 3, 6, and 12-month installment plans. No hidden fees — what you see is what you pay.",
  },
  {
    question: "What is your warranty policy?",
    answer:
      "Every laptop comes with a 2-year manufacturer warranty plus our 30-day no-questions-asked return policy. Extended warranty available up to 4 years.",
  },
  {
    question: "Do you ship outside Addis Ababa?",
    answer:
      "Absolutely. We deliver nationwide via trusted logistics partners. Delivery to regional cities typically takes 2-3 business days.",
  },
  {
    question: "Can I upgrade RAM or storage later?",
    answer:
      "Most of our laptops have user-upgradeable components. Check the 'Specs' tab on each product page for upgrade details and compatible parts.",
  },
  {
    question: "Do you offer student discounts?",
    answer:
      "Yes! Students with a valid ID get an additional 5% off. We also run back-to-school promotions in September and January.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="border-b border-border/50 last:border-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-6 text-left transition-colors hover:text-primary"
      >
        <span className="text-lg font-medium text-foreground">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
          className="ml-4 shrink-0"
        >
          {isOpen ? (
            <Minus className="h-5 w-5 text-primary" />
          ) : (
            <Plus className="h-5 w-5 text-muted-foreground" />
          )}
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <p className="pb-6 leading-relaxed text-muted-foreground">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="w-full bg-background py-24">
      <div className="container mx-auto max-w-3xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <Badge variant="outline" className="mb-4">
            <HelpCircle className="mr-1 h-3 w-3" />
            Support
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Frequently Asked
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need to know before buying.
          </p>
        </motion.div>

        <div className="rounded-2xl border border-border/50 bg-card p-6 md:p-8">
          {faqs.map((faq, index) => (
            <FAQItem key={faq.question} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
