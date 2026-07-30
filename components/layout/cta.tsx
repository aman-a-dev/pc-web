import { RevealText } from "@/components/vendor/reveal-text";
import { DrawLineText } from "@/components/vendor/draw-line-text";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-background to-muted/30 overflow-hidden">
      {/* Background subtle glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center text-center space-y-8">
        {/* Main Heading Animation */}
        <div className="w-full flex flex-col items-center gap-2 px-4">
          <DrawLineText
            text="POWER YOUR POTENTIAL"
            fontSize={80} // Larger base size, scales down automatically on mobile
            color="currentColor"
            strokeWidth={2}
            wordSpacing={25} // Increased spacing between words
            letterSpacing={2} // Added spacing between letters
            oneByOne={false}
            className="text-foreground w-full max-w-4xl"
          />
          <DrawLineText
            text="LATEST LAPTOPS"
            fontSize={40}
            color="currentColor"
            strokeWidth={1.5}
            wordSpacing={15}
            letterSpacing={1}
            oneByOne={false}
            className="text-primary w-full max-w-2xl"
          />
        </div>
        {/* Subheading Animation */}
        <div className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground px-4">
          <RevealText type="lines" className="text-center w-full items-center">
            Experience unmatched performance, stunning displays, and all-day
            battery life. Find the perfect machine to elevate your workflow
            today.
          </RevealText>
        </div>
        {/* Shadcn Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="text-base px-8 py-6 font-semibold shadow-lg shadow-primary/20"
          >
            Shop Laptops
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base px-8 py-6 font-semibold"
          >
            Compare Models
          </Button>
        </div>
      </div>
    </section>
  );
}
