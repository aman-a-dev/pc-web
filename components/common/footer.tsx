"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, Variants } from "framer-motion";
import {
  IconBrandGithub,
  IconBrandTwitter,
  IconBrandInstagram,
  IconDeviceLaptop,
  IconServer,
  IconCpu,
  IconHeadset,
  IconTruckDelivery,
  IconShieldCheck,
  IconCreditCard,
  IconHeart,
} from "@tabler/icons-react";
import Logo from "./logo";
import ThemeSwitcher from "./theme-switcher";
import { BRAND } from "@/lib/brand";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Container animation
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  } as const;

  // Child item animation
  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  } as const;

  // Feature card hover animation
  const featureVariants = {
    hover: {
      scale: 1.05,
      y: -5,
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.95,
    },
  } as const;

  // Social icon animation
  const socialVariants = {
    hover: {
      scale: 1.2,
      rotate: 5,
      color: "hsl(var(--primary))",
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.9,
    },
  } as const;

  // Heart beat animation
  // FIX: Explicitly type as Variants instead of using `as const`
  // because `as const` makes the scale array readonly, which Framer Motion rejects.
  const heartVariants: Variants = {
    animate: {
      scale: [1, 1.3, 1],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
      className="border-t border-border bg-background text-foreground py-8 px-4 mt-auto"
    >
      <div className="mb-3">
        <ThemeSwitcher />
      </div>
      <div className="max-w-6xl mx-auto">
        {/* Trust Badges */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 pb-8 border-b border-border"
        >
          {[
            {
              icon: IconTruckDelivery,
              label: "Free Shipping",
              sub: "On orders over ETB 500",
            },
            {
              icon: IconShieldCheck,
              label: "2 Year Warranty",
              sub: "On all PCs",
            },
            {
              icon: IconCreditCard,
              label: "Secure Payment",
              sub: "Pay when you get it",
            },
            {
              icon: IconHeadset,
              label: "24/7 Support",
              sub: "Live chat & email",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={featureVariants}
              whileHover="hover"
              whileTap="tap"
              className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/30 hover:bg-muted/50 cursor-default transition-colors"
            >
              <item.icon size={28} stroke={1.5} className="text-primary mb-2" />
              <span className="font-semibold text-sm text-foreground">
                {item.label}
              </span>
              <span className="text-xs text-muted-foreground">{item.sub}</span>
            </motion.div>
          ))}
        </motion.div>
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <motion.div
              className="flex items-center gap-2 mb-3"
              whileHover={{ scale: 1.02 }}
            >
              <Logo />
            </motion.div>
            <p className="text-muted-foreground text-sm">
              Premium gaming & professional PCs built for performance.
            </p>
            <motion.div
              className="flex items-center gap-1 mt-3 text-xs text-muted-foreground/60"
              whileHover={{ color: "hsl(var(--primary))" }}
            >
              <IconCpu size={14} stroke={1.5} />
              <span>Powered by {BRAND.name}</span>
            </motion.div>
          </motion.div>
          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-lg mb-3 text-foreground">Shop</h4>
            <ul className="space-y-2 text-sm">
              {["Gaming PCs", "Workstations", "Components", "Accessories"].map(
                (item) => (
                  <motion.li
                    key={item}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link
                      href={`/shop/${item.toLowerCase().replace(" ", "-")}`}
                      className="text-muted-foreground hover:text-foreground transition-colors inline-block"
                    >
                      {item}
                    </Link>
                  </motion.li>
                ),
              )}
            </ul>
          </motion.div>
          {/* Support */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-lg mb-3 text-foreground">
              Support
            </h4>
            <ul className="space-y-2 text-sm">
              {["Contact", "Warranty", "Returns", "FAQs"].map((item) => (
                <motion.li
                  key={item}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="text-muted-foreground hover:text-foreground transition-colors inline-block"
                  >
                    {item}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          {/* Social */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-lg mb-3 text-foreground">
              Connect
            </h4>
            <div className="flex gap-3 mb-4">
              {[
                { icon: IconBrandGithub, label: "GitHub", href: "#" },
                { icon: IconBrandTwitter, label: "Twitter", href: "#" },
                { icon: IconBrandInstagram, label: "Instagram", href: "#" },
              ].map((social) => (
                <motion.div
                  key={social.label}
                  variants={socialVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Link
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground p-2 rounded-lg bg-muted/50 hover:bg-muted inline-block"
                    aria-label={social.label}
                  >
                    <social.icon size={20} stroke={1.5} />
                  </Link>
                </motion.div>
              ))}
            </div>
            <motion.div
              className="flex items-center gap-2 text-xs text-muted-foreground/60"
              whileHover={{ color: "hsl(var(--primary))" }}
            >
              <IconServer size={14} stroke={1.5} />
              <span>100% Uptime</span>
            </motion.div>
          </motion.div>
        </div>
        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          className="border-t border-border mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-muted-foreground"
        >
          <motion.span whileHover={{ color: "hsl(var(--foreground))" }}>
            © {currentYear} PC Hub. All rights reserved.
          </motion.span>
          <div className="flex items-center gap-4 text-xs">
            <motion.div whileHover={{ y: -2 }}>
              <Link
                href="/privacy"
                className="hover:text-foreground transition-colors"
              >
                Privacy
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }}>
              <Link
                href="/terms"
                className="hover:text-foreground transition-colors"
              >
                Terms
              </Link>
            </motion.div>
            <motion.div
              className="flex items-center gap-1"
              whileHover={{ scale: 1.05 }}
            >
              <span>Made with</span>
              <motion.span
                variants={heartVariants}
                animate="animate"
                className="text-red-500 inline-block"
              >
                <IconHeart size={14} fill="#ef4444" stroke={1.5} />
              </motion.span>
              by{" "}
              <a
                href="https://aman.is-a-fullstack.dev"
                className="underline decoration-2 decoration-primary"
              >
                Amanuel
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
