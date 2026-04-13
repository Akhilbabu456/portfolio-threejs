import { useEffect, useRef, useState } from "react";
import RevealText from "@/components/RevealText";
import { useParallax } from "@/hooks/useParallax";

const skills = [
  { name: "React JS", level: 95, category: "frontend" },
  { name: "Node.js", level: 92, category: "backend" },
  { name: "Java", level: 90, category: "backend" },
  { name: "SpringBoot", level: 88, category: "backend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "MongoDB", level: 92, category: "database" },
  { name: "Wordpress", level: 92, category: "frontend" },
  { name: "Django", level: 88, category: "backend" },
  { name: "Flask", level: 82, category: "backend" },
  { name: "MySQL", level: 88, category: "database" },
  { name: "PHP", level: 85, category: "backend" },
  { name: "CodeIgniter", level: 80, category: "backend" },
  { name: "Webflow", level: 90, category: "frontend" },
  { name: "Framer", level: 90, category: "frontend" },
  { name: "Express.js", level: 90, category: "backend" },
  { name: "React Native", level: 85, category: "frontend" },
  { name: "Electron JS", level: 85, category: "tools" },
  { name: "Tailwind CSS", level: 95, category: "frontend" },
  { name: "Bootstrap", level: 90, category: "frontend" },
  { name: "Socket.io", level: 82, category: "backend" },
  { name: "Cron Jobs", level: 85, category: "backend" },
  { name: "Docker", level: 80, category: "tools" },
  { name: "Vercel", level: 90, category: "tools" },
  { name: "Redux", level: 88, category: "frontend" },
  { name: "Next.js", level: 85, category: "frontend" },
  { name: "Git / Postman", level: 85, category: "tools" },
];

const categoryColors: Record<string, string> = {
  frontend: "hsla(258, 85%, 63%, 0.8)",
  backend: "hsla(187, 100%, 50%, 0.8)",
  database: "hsla(140, 70%, 50%, 0.8)",
  tools: "hsla(340, 80%, 60%, 0.8)",
};

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);
  const skillsGridRef = useRef<HTMLDivElement>(null);
  const parallaxDotGrid = useParallax(-0.2);

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  useEffect(() => {
    let target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId: number;

    const handleMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      target = { x: (e.clientX - cx) / cx, y: (e.clientY - cy) / cy };
    };

    const animate = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      setTilt({ x: current.x, y: current.y });
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    rafId = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Find connected skills (same category)
  const getConnected = (index: number) => {
    return skills
      .map((s, i) => i)
      .filter(
        (i) => i !== index && skills[i].category === skills[index].category,
      );
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-screen py-32 overflow-hidden"
    >
      <div
        ref={parallaxDotGrid}
        className="pointer-events-none absolute inset-0 dot-grid opacity-40"
      />

      <div className="container relative z-10 mx-auto max-w-6xl px-6">
        <div className="relative z-10 mb-16">
          <RevealText
            tag="h2"
            className="font-heading text-4xl font-bold text-foreground md:text-6xl"
          >
            Skills & Expertise
          </RevealText>
        </div>

        <div
          ref={skillsGridRef}
          className="relative"
          style={{
            perspective: "1200px",
          }}
        >
          <div
            className="grid grid-cols-3 gap-6 md:grid-cols-4 lg:gap-8"
            style={{
              transform: `rotateX(${tilt.y * -5}deg) rotateY(${tilt.x * 8}deg)`,
              transition: "transform 0.1s linear",
            }}
          >
            {skills.map((skill, i) => {
              const isHovered = hoveredSkill === i;
              const connectedIndices =
                hoveredSkill !== null ? getConnected(hoveredSkill) : [];
              const isConnected = connectedIndices.includes(i);
              const color =
                categoryColors[skill.category] || "hsla(258,85%,63%,0.8)";

              return (
                <div
                  key={skill.name}
                  className="interactive group flex flex-col items-center gap-3 rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm md:p-6"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible
                      ? isHovered
                        ? "scale(1.1)"
                        : isConnected
                          ? "scale(1.05)"
                          : "scale(1)"
                      : "scale(0)",
                    transition: `opacity 0.5s ease-out ${i * 0.06}s, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${visible ? (isHovered || isConnected ? "0s" : `${i * 0.06}s`) : `${i * 0.06}s`}`,
                    boxShadow: isHovered
                      ? `0 0 30px ${color.replace("0.8", "0.3")}`
                      : isConnected
                        ? `0 0 15px ${color.replace("0.8", "0.15")}`
                        : "none",
                    borderColor: isHovered
                      ? color
                      : isConnected
                        ? color.replace("0.8", "0.3")
                        : undefined,
                  }}
                  onMouseEnter={() => setHoveredSkill(i)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  {/* Circular progress ring */}
                  <div className="relative flex h-16 w-16 items-center justify-center md:h-20 md:w-20">
                    <svg
                      className="absolute inset-0 -rotate-90"
                      viewBox="0 0 64 64"
                    >
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="hsla(240,10%,18%,0.5)"
                        strokeWidth="2"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke={color}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 28}`}
                        strokeDashoffset={
                          visible
                            ? `${2 * Math.PI * 28 * (1 - skill.level / 100)}`
                            : `${2 * Math.PI * 28}`
                        }
                        style={{
                          transition: `stroke-dashoffset 1.2s ease-out ${i * 0.06 + 0.3}s`,
                        }}
                      />
                    </svg>
                    <span className="relative font-mono text-sm font-semibold text-foreground">
                      {skill.level}
                    </span>
                  </div>

                  <span className="text-center font-heading text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground md:text-sm">
                    {skill.name}
                  </span>

                  {/* Category dot */}
                  <div
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Category legend */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {Object.entries(categoryColors).map(([category, color]) => (
            <div key={category} className="flex items-center gap-2">
              <div
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="font-mono text-xs capitalize text-muted-foreground">
                {category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
