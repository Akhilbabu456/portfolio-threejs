import { useEffect, useRef, useState } from 'react';
import RevealText from '@/components/RevealText';
import { useParallax } from '@/hooks/useParallax';

const stats = [
  { label: 'Years Experience', value: 3 },
  { label: 'Projects Completed', value: 12 },
  { label: 'Happy Clients', value: 8 },
];

const funFacts = [
  '☕ Coffee addict',
  '💻 Code refactoring enthusiast',
  '🏔️ Travel lover',
  '🎮 Occasional gamer',
];

const TeamCard = ({ name, initials, role, summary, details, image, color }: { 
  name: string, 
  initials: string, 
  role: string, 
  summary: string, 
  details: string[], 
  image?: string,
  color?: string 
}) => {
  const [flipped, setFlipped] = useState(false);
  
  return (
    <div 
      className="interactive relative h-[380px] w-full cursor-pointer"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped(!flipped)}
    >
      <div 
        className="relative h-full w-full transition-transform duration-700" 
        style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0)' }}
      >
        {/* Front */}
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-border/50 bg-card/50 p-8 backdrop-blur-sm text-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-primary/20 to-accent/20"
               style={color ? { backgroundImage: `linear-gradient(to bottom right, ${color}, transparent)` } : {}}>
            {image ? (
              <img src={image} alt={name} className="h-full w-full object-cover" />
            ) : (
              <span className="font-heading text-3xl font-bold text-gradient">{initials}</span>
            )}
          </div>
          <h4 className="font-heading text-xl font-bold text-foreground">{name}</h4>
          <p className="text-sm font-mono text-primary mb-4">{role}</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{summary}</p>
          <p className="mt-4 text-[10px] uppercase tracking-widest text-primary opacity-50">Hover to flip</p>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-primary/30 bg-card p-8 text-center"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <h4 className="mb-4 font-heading text-sm font-bold text-primary uppercase tracking-wider">Key Highlights</h4>
          <div className="space-y-3">
            {details.map((detail, i) => (
              <p key={i} className="text-xs text-muted-foreground leading-relaxed">{detail}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [counters, setCounters] = useState(stats.map(() => 0));
  const [countersStarted, setCountersStarted] = useState(false);
  const parallaxAvatar = useParallax(-0.12);
  const parallaxBlob = useParallax(-0.05);
  const parallaxAccent = useParallax(-0.3);

  // Clip-path title reveal
  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.clipPath = 'inset(0 0% 0 0)';
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Count-up animation
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !countersStarted) {
        setCountersStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [countersStarted]);

  useEffect(() => {
    if (!countersStarted) return;
    const duration = 2000;
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCounters(stats.map(s => Math.round(s.value * eased)));
      if (progress >= 1) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [countersStarted]);

  // Mouse parallax
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  useEffect(() => {
    let rafId: number;
    let target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const handleMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      target = { x: (e.clientX - cx) / cx, y: (e.clientY - cy) / cy };
    };

    const animate = () => {
      current.x += (target.x - current.x) * 0.07;
      current.y += (target.y - current.y) * 0.07;
      setMouseOffset({ x: current.x, y: current.y });
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen py-32 overflow-hidden"
      style={{
        perspective: '800px',
      }}
    >
      {/* Background blob */}
      <div ref={parallaxBlob} className="pointer-events-none absolute left-1/4 top-1/3 h-[500px] w-[500px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, hsla(258,85%,63%,0.15), transparent 70%)',
          transform: `translate(${mouseOffset.x * 6}px, ${mouseOffset.y * 6}px)`,
        }}
      />

      {/* Floating accent */}
      <div ref={parallaxAccent} className="pointer-events-none absolute right-[15%] top-[15%]">
        <div className="h-20 w-20 rounded-xl border border-accent/20"
          style={{
            transform: `rotate(30deg) translate(${mouseOffset.x * 14}px, ${mouseOffset.y * 14}px)`,
            background: 'linear-gradient(135deg, hsla(187,100%,50%,0.05), transparent)',
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl px-6">
        <h2
          ref={titleRef}
          className="mb-16 font-heading text-4xl font-bold text-foreground md:text-6xl transition-[clip-path] duration-800 ease-out"
          style={{ clipPath: 'inset(0 100% 0 0)' }}
        >
          About <span className="text-gradient">Me</span>
        </h2>

        <div className="grid gap-16 md:grid-cols-2 items-center"
          style={{ transform: `rotateX(${mouseOffset.y * -4}deg) rotateY(${mouseOffset.x * 6}deg)` }}
        >
          {/* Avatar with 3D flip */}
          <div ref={parallaxAvatar} className="flex justify-center">
            <div
              className="interactive relative h-72 w-72 cursor-pointer md:h-80 md:w-80"
              style={{ perspective: '600px' }}
              onClick={() => setFlipped(!flipped)}
              onMouseEnter={() => setFlipped(true)}
              onMouseLeave={() => setFlipped(false)}
            >
              <div
                className="relative h-full w-full transition-transform duration-700"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: flipped ? 'rotateY(180deg)' : 'rotateY(0)',
                }}
              >
                {/* Front */}
                <div
                  className="absolute inset-0 flex items-center justify-center rounded-2xl border border-border bg-card"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                      <img src="/hero.png" alt="Profile" className="h-full w-full object-cover" />
                    </div>
                    <p className="font-heading text-lg font-semibold text-foreground">Akhil Babu S</p>
                    <p className="text-sm text-muted-foreground">Full Stack Developer</p>
                  </div>
                </div>
                {/* Back */}
                <div
                  className="absolute inset-0 flex items-center justify-center rounded-2xl border border-primary/30 bg-card p-6"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="text-center">
                    <p className="mb-4 font-heading text-sm font-semibold text-primary">Fun Facts</p>
                    <div className="space-y-2">
                      {funFacts.map((fact, i) => (
                        <p key={i} className="text-sm text-muted-foreground">{fact}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div style={{ transform: `translate(${mouseOffset.x * 3}px, ${mouseOffset.y * 3}px)` }}>
            <RevealText tag="p" className="mb-8 text-lg leading-relaxed text-muted-foreground">
              I am a Full Stack Developer and Software Development Team Lead with expertise in building scalable, product-based applications. I specialize in RESTful APIs, modern frontend frameworks, and robust backend systems using the MERN stack and Java SpringBoot.
            </RevealText>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <span className="block font-heading text-3xl font-bold text-gradient md:text-4xl">
                    {counters[i]}+
                  </span>
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-32">
          <h3 className="mb-12 text-center font-heading text-3xl font-bold text-foreground">Meet the Team</h3>
          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            <TeamCard 
              name="Akhil Babu S"
              initials="AB"
              role="Team Lead / Full Stack Developer"
              summary="Spearheading architecture, RESTful API design, and full-stack implementation across resilient systems."
              image="/hero.png"
              details={[
                "Expertise in MERN and Spring Boot",
                "Scalable Architecture Design",
                "Leading high-performance dev teams",
                "Product strategy and deployment"
              ]}
            />
            <TeamCard 
              name="Rakesh RG"
              initials="RR"
              role="Software Engineer"
              summary="Passionate Full-Stack Developer with 3 years of experience building scalable MERN web applications."
              details={[
                "Developed ThriveWoo B2B sales platform",
                "Optimized LMS for 200+ students",
                "Expert in real-time chat with Socket.io",
                "Skilled in Django, Flask and PHP"
              ]}
              color="hsla(187,100%,50%,0.2)"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
