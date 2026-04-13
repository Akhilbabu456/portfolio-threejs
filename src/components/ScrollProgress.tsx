import { useEffect, useRef, useState } from 'react';

const sections = ['hero', 'about', 'projects', 'skills', 'contact'];

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const animate = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const p = docHeight > 0 ? scrollTop / docHeight : 0;
      setProgress(p);

      // Determine active section
      const sectionEls = sections.map(id => document.getElementById(id));
      for (let i = sectionEls.length - 1; i >= 0; i--) {
        const el = sectionEls[i];
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) {
          setActiveSection(i);
          break;
        }
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <>
      {/* Right progress line */}
      <div className="fixed right-2 top-0 z-50 hidden h-full w-[2px] md:block">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-muted/30">
          <div
            className="absolute left-0 top-0 w-full origin-top"
            style={{
              height: '100%',
              transform: `scaleY(${progress})`,
              background: 'linear-gradient(to bottom, hsl(258, 85%, 63%), hsl(187, 100%, 50%))',
              transition: 'transform 0.1s',
            }}
          />
        </div>
        {/* Section dots */}
        {sections.map((_, i) => (
          <div
            key={i}
            className="absolute left-1/2 -translate-x-1/2"
            style={{ top: `${(i / (sections.length - 1)) * 100}%` }}
          >
            <div
              className="h-2 w-2 rounded-full transition-all duration-300"
              style={{
                backgroundColor: i === activeSection ? 'hsl(258, 85%, 63%)' : 'hsl(var(--muted))',
                transform: i === activeSection ? 'scale(1.8)' : 'scale(1)',
                boxShadow: i === activeSection ? '0 0 12px hsla(258, 85%, 63%, 0.6)' : 'none',
              }}
            />
          </div>
        ))}
      </div>

      {/* Left percentage counter */}
      <div className="fixed left-6 top-1/2 z-50 hidden -translate-y-1/2 md:block">
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {Math.round(progress * 100)}%
        </span>
      </div>
    </>
  );
};

export default ScrollProgress;
