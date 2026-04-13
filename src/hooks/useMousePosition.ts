import { useEffect, useRef, useCallback } from 'react';

interface MousePos {
  x: number;
  y: number;
}

export const useMousePosition = (lerp = 0.06) => {
  const pos = useRef<MousePos>({ x: 0, y: 0 });
  const smoothPos = useRef<MousePos>({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  const animate = useCallback(() => {
    smoothPos.current.x += (pos.current.x - smoothPos.current.x) * lerp;
    smoothPos.current.y += (pos.current.y - smoothPos.current.y) * lerp;
    rafId.current = requestAnimationFrame(animate);
  }, [lerp]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [animate]);

  return { raw: pos, smooth: smoothPos };
};
