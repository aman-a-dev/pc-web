"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

import Logo from "./logo";
import { BRAND } from "@/lib/brand";

const menuLinks = [
  { path: "/", label: "Home" },
  { path: "/products", label: "Products" },
  { path: "/#features", label: "Features" },
  { path: "/#faq", label: "FAQ" },
  { path: "/#comparison", label: "Comparison" },
  { path: "/contact", label: "Contact" },
];

export default function Nav() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useGSAP(
    () => {
      gsap.set(".menu-link-item-holder", { y: 75 });

      tl.current = gsap
        .timeline({ paused: true })
        .to(".menu-overlay", {
          duration: 1.25,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "power4.inOut",
        })
        .to(".menu-link-item-holder", {
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power4.inOut",
          delay: -0.75,
        });
    },
    { scope: containerRef },
  );

  useEffect(() => {
    if (isMenuOpen) tl.current?.play();
    else tl.current?.reverse();
  }, [isMenuOpen]);

  return (
    <div ref={containerRef} className="relative w-full z-10 text-foreground">
      {/* Top Bar */}
      <div className="fixed h-fit inset-0 flex items-center justify-between p-8 text-black">
        <div className="flex items-center gap-2 border bg-background rounded-full px-7 py-2">
          <Link href="/">
            <Logo />
          </Link>
        </div>

        <button
          onClick={toggleMenu}
          className="uppercase text-sm font-medium border bg-background rounded-full px-7 py-4 cursor-pointer text-foreground"
        >
          Menu
        </button>
      </div>
      <div className="fixed inset-0 h-fit"></div>

      {/* Overlay */}
      <div className="menu-overlay fixed inset-0 z-20 flex bg-background p-8 [clip-path:polygon(0_0,100%_0,100%_0,0_0)]">
        {/* Overlay Bar */}
        <div className="fixed inset-x-0 top-0 flex items-center justify-between p-8">
          <Link
            href="/"
            className="uppercase text-sm font-medium text-foreground"
          >
            {BRAND.name}
          </Link>

          <button
            onClick={toggleMenu}
            className="uppercase text-sm font-medium text-foreground border cursor-pointer border-white rounded-full px-7 py-4"
          >
            Close
          </button>
        </div>

        {/* Close Icon */}
        <div className="hidden flex-2 items-end md:flex">
          <div className="flex flex-col justify-center uppercase text-sm font-medium">
            @{new Date().getFullYear()}
          </div>
        </div>

        {/* Menu Content */}
        <div className="flex flex-4 flex-col justify-between pt-32">
          {/* Links */}
          <div className="space-y-5 group">
            {menuLinks.map((link, index) => (
              <div key={index} className="w-max overflow-hidden">
                <div className="menu-link-item-holder relative">
                  <Link
                    href={link.path}
                    onClick={toggleMenu}
                    className="block uppercase transition-colors duration-500 text-primary ound group-hover:text-neutral-500 hover:text-foreground font-normal tracking-[-0.02em] leading-[85%] text-4xl md:text-[80px]"
                  >
                    {link.label}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
