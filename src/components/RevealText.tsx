import { useEffect, useRef } from 'react';

interface RevealTextProps {
  children: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  gradient?: boolean;
}

const RevealText = ({ children, className = '', tag: Tag = 'span', delay = 0, gradient = false }: RevealTextProps) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const timeout = setTimeout(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            const words = el.querySelectorAll('.reveal-word');
            words.forEach((word, i) => {
              const wordEl = word as HTMLElement;
              wordEl.style.transitionDelay = `${delay + i * 0.06}s`;
              wordEl.style.transform = 'translateY(0)';
              wordEl.style.opacity = '1';
            });
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    }, 300);

    return () => clearTimeout(timeout);
  }, [delay]);

  const words = children.split(' ');

  const gradientStyle = gradient ? {
    background: 'var(--gradient-primary)',
    WebkitBackgroundClip: 'text' as const,
    WebkitTextFillColor: 'transparent' as const,
    backgroundClip: 'text' as const,
  } : {};

  return (
    <Tag ref={ref as any} className={className} style={{ display: 'block' }}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pt-4 -mt-4 pb-4 -mb-4">
          <span
            className="reveal-word inline-block"
            style={{
              transform: 'translateY(120%)',
              opacity: 0,
              transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease',
              transitionDelay: '0s',
              ...gradientStyle,
            }}
          >
            {word}&nbsp;
          </span>
        </span>
      ))}
    </Tag>
  );
};

export default RevealText;
