import { useState, useEffect, useRef } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [shatter, setShatter] = useState(false);
  const [hidden, setHidden] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    const start = Date.now();
    const duration = 2000;

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(p);

      if (p >= 100) {
        clearInterval(intervalRef.current);
        setTimeout(() => setShatter(true), 200);
        setTimeout(() => {
          setHidden(true);
          onComplete();
        }, 1200);
      }
    }, 30);

    return () => clearInterval(intervalRef.current);
  }, [onComplete]);

  if (hidden) return null;

  const segments = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-background transition-opacity duration-500"
      style={{ opacity: shatter ? 0 : 1 }}
    >
      <div className="relative flex items-center justify-center">
        {!shatter ? (
          <div
            className="rounded-full border border-primary"
            style={{
              width: `${Math.min(progress * 2, 200)}px`,
              height: `${Math.min(progress * 2, 200)}px`,
              transition: 'width 0.1s, height 0.1s',
            }}
          />
        ) : (
          segments.map((i) => (
            <div
              key={i}
              className="absolute h-[1px] w-[100px] bg-primary origin-left"
              style={{
                '--rot': `${(i * 360) / 24}deg`,
                transform: `rotate(${(i * 360) / 24}deg)`,
                animation: 'shatterOut 0.8s ease-out forwards',
                animationDelay: `${i * 0.02}s`,
              } as React.CSSProperties}
            />
          ))
        )}
        <span className="absolute font-mono text-2xl font-medium text-foreground tabular-nums">
          {progress}
        </span>
      </div>
    </div>
  );
};

export default LoadingScreen;
