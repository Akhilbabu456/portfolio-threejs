import { useState, useCallback } from "react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import NavBar from "@/components/NavBar";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";
import Contact from "@/sections/Contact";

const Index = () => {
  const [loaded, setLoaded] = useState(false);
  useSmoothScroll();

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}
      <CustomCursor />
      <ScrollProgress />
      <NavBar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      {/* Footer */}
      <footer className="relative z-10 border-t border-border py-8 text-center">
        <p className="font-mono text-xs text-muted-foreground">
          © 2026 Akhil. Built with React, Three.js & GSAP.
        </p>
      </footer>
    </>
  );
};

export default Index;
