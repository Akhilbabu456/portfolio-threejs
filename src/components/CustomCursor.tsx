import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hovering, setHovering] = useState(false);
  const mouse = useRef({ x: -100, y: -100 });
  const outerPos = useRef({ x: -100, y: -100 });
  const trailPositions = useRef(Array.from({ length: 8 }, () => ({ x: -100, y: -100 })));
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    const handleMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"], input, textarea, .interactive')) {
        setHovering(true);
      }
    };

    const handleOut = () => setHovering(false);

    const animate = () => {
      outerPos.current.x += (mouse.current.x - outerPos.current.x) * 0.08;
      outerPos.current.y += (mouse.current.y - outerPos.current.y) * 0.08;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate(${outerPos.current.x - 20}px, ${outerPos.current.y - 20}px) scale(${hovering ? 2.5 : 1})`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${mouse.current.x - 3}px, ${mouse.current.y - 3}px)`;
      }

      for (let i = 0; i < 8; i++) {
        const prev = i === 0 ? outerPos.current : trailPositions.current[i - 1];
        trailPositions.current[i].x += (prev.x - trailPositions.current[i].x) * (0.15 - i * 0.012);
        trailPositions.current[i].y += (prev.y - trailPositions.current[i].y) * (0.15 - i * 0.012);
        const el = trailRefs.current[i];
        if (el) {
          el.style.transform = `translate(${trailPositions.current[i].x - 2}px, ${trailPositions.current[i].y - 2}px)`;
          el.style.opacity = `${0.3 * Math.pow(0.6, i)}`;
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseout', handleOut, { passive: true });
    rafRef.current = requestAnimationFrame(animate);
    document.body.classList.add('cursor-none');

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      cancelAnimationFrame(rafRef.current);
      document.body.classList.remove('cursor-none');
    };
  }, [hovering]);

  const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches;
  if (isMobile) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9998]">
      <div
        ref={outerRef}
        className="absolute h-10 w-10 rounded-full border border-primary transition-colors duration-200"
        style={{
          borderRadius: hovering ? '8px' : '50%',
          backgroundColor: hovering ? 'hsla(258, 85%, 63%, 0.15)' : 'transparent',
          transition: 'border-radius 0.3s, background-color 0.3s',
        }}
      />
      <div
        ref={innerRef}
        className="absolute h-1.5 w-1.5 rounded-full bg-primary"
      />
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          ref={el => { trailRefs.current[i] = el; }}
          className="absolute h-1 w-1 rounded-full bg-primary"
        />
      ))}
    </div>
  );
};

export default CustomCursor;
