import Hero from "@/components/layout/hero";
import Macbook from "@/components/layout/macbook";
import Features from "@/components/layout/features";
import Products from "@/components/layout/products";
import Testimonials from "@/components/layout/testimonials";
import Comparison from "@/components/layout/comparison";
import FAQ from "@/components/layout/faq";
import CTA from "@/components/layout/cta";

export default function Home() {
  return (
    <div>
      <Hero />
      <Products />
      <Macbook />
      <Features />
      <Testimonials />
      <Comparison />
      <FAQ />
      <CTA />
    </div>
  );
}
