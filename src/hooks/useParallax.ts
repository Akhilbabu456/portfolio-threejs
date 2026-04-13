import { useEffect, useRef } from 'react';

export const useParallax = (speed: number) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;
    let currentY = 0;

    const animate = () => {
      const targetY = window.scrollY * speed;
      currentY += (targetY - currentY) * 0.1;
      if (ref.current) {
        ref.current.style.transform = `translate3d(0, ${currentY}px, 0)`;
        ref.current.style.willChange = 'transform';
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [speed]);

  return ref;
};
