import { useEffect, useRef } from "react";
import HeroScene from "@/components/HeroScene";
import RevealText from "@/components/RevealText";
import { useParallax } from "@/hooks/useParallax";

const marqueeText =
  "FULL STACK DEVELOPER · MERN STACK · JAVA SPRINGBOOT · REACT NATIVE · NEXT.JS · ";

const Hero = () => {
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const sectionCounterRef = useRef<HTMLSpanElement>(null);
  const parallaxSubtitle = useParallax(-0.15);
  const parallaxMarquee = useParallax(-0.6);
  const parallaxShape = useParallax(-0.25);

  useEffect(() => {
    let rafId: number;
    const animate = () => {
      if (sectionCounterRef.current) {
        const scrollRatio =
          window.scrollY /
          (document.documentElement.scrollHeight - window.innerHeight);
        const sectionNum = Math.floor(scrollRatio * 5) + 1;
        sectionCounterRef.current.textContent = String(sectionNum).padStart(
          3,
          "0",
        );
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center overflow-hidden pb-8 pt-32"
    >
      <HeroScene />

      {/* Background section counter */}
      <span
        ref={sectionCounterRef}
        className="pointer-events-none absolute right-[10%] top-1/2 -translate-y-1/2 font-heading text-[20vw] font-bold leading-none text-foreground/[0.03] select-none"
      >
        001
      </span>

      {/* Marquee ticker - depth layer 1 */}
      <div
        ref={parallaxMarquee}
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-[200vw] opacity-[0.06]"
      >
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "marquee 20s linear infinite" }}
        >
          <span className="font-heading text-6xl font-bold text-foreground md:text-8xl">
            {marqueeText}
            {marqueeText}
          </span>
        </div>
      </div>

      {/* Decorative geometric shape */}
      <div
        ref={parallaxShape}
        className="pointer-events-none absolute left-[10%] top-[20%]"
      >
        <div
          className="h-32 w-32 rounded-2xl border border-primary/20 md:h-48 md:w-48"
          style={{
            transform: "rotate(45deg)",
            background:
              "linear-gradient(135deg, hsla(258,85%,63%,0.05), transparent)",
          }}
        />
      </div>

      {/* Spacer to perfectly center content */}
      <div className="flex-1" />

      {/* Main content */}
      <div className="relative z-10 w-full mx-auto max-w-4xl px-6 text-center">
        <div ref={parallaxSubtitle} className="mb-4">
          <span className="inline-block rounded-full border border-primary/30 px-4 py-1.5 font-mono text-xs tracking-widest text-primary">
            FULL STACK DEVELOPER
          </span>
        </div>

        <h1 className="mb-6 font-heading text-5xl font-bold leading-[1.1] text-foreground md:text-7xl lg:text-8xl">
          <RevealText tag="span" className="block">
            Crafting Digital
          </RevealText>
          <RevealText tag="span" className="block" delay={0.3} gradient>
            Experiences
          </RevealText>
        </h1>

        <p
          className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.8s" }}
        >
          I am a Full Stack Developer and Software Development Team Lead with
          expertise in building scalable, product-based applications.
        </p>

        <div
          className="flex items-center justify-center gap-4 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "1s" }}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="interactive btn-ripple rounded-lg bg-primary px-6 py-3 font-heading text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            View Work
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="interactive rounded-lg border border-border px-6 py-3 font-heading text-sm font-semibold text-foreground transition-all hover:border-primary/50 hover:bg-primary/5"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Spacer to push indicator down */}
      <div className="flex-[1.5] min-h-[120px]" />

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="relative z-10 flex flex-col items-center gap-3 py-4"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Scroll
        </span>
        <div className="relative h-12 w-[1px] overflow-hidden bg-muted/30">
          <div
            className="absolute left-0 top-0 h-full w-full bg-primary"
            style={{ animation: "breathe 2s ease-in-out infinite" }}
          />
        </div>
        <svg
          className="h-4 w-4 text-muted-foreground"
          style={{ animation: "breathe 2s ease-in-out infinite" }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
