import { useEffect, useRef, useState, useCallback } from "react";
import RevealText from "@/components/RevealText";
import { useParallax } from "@/hooks/useParallax";

const projects = [
  {
    title: "Real-Time Chat Application",
    description:
      "Real-time chat platform using Socket.io and live video call with screen sharing for seamless communication.",
    tags: ["React", "Node.js", "Socket.io", "ZEGO Cloud"],
    gradient: "from-[hsla(258,85%,63%,0.3)] to-[hsla(280,80%,50%,0.1)]",
  },
  {
    title: "BookMyFilm",
    description:
      "Robust movie booking platform integrated with Razorpay, Node Mailer, and QR code ticketing.",
    tags: ["React", "Express", "MongoDB", "Razorpay"],
    gradient: "from-[hsla(187,100%,50%,0.3)] to-[hsla(200,80%,50%,0.1)]",
  },
  {
    title: "InkWell Chronicles",
    description:
      "Blog project featuring both admin and user interfaces with OAuth 2.0 and JWT authentication.",
    tags: ["React", "Springboot", "Firebase", "MySQL"],
    gradient: "from-[hsla(340,80%,55%,0.3)] to-[hsla(320,70%,40%,0.1)]",
  },
  {
    title: "Recipe App",
    description:
      "Recipe sharing application with Cloudinary for image management, Material UI, and Spring Security.",
    tags: ["Angular", "Springboot", "MySQL", "Tailwind"],
    gradient: "from-[hsla(140,70%,45%,0.3)] to-[hsla(160,60%,35%,0.1)]",
  },
];

interface TiltState {
  rotateX: number;
  rotateY: number;
  highlightX: number;
  highlightY: number;
}

const ProjectCard = ({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<TiltState>({
    rotateX: 0,
    rotateY: 0,
    highlightX: 50,
    highlightY: 50,
  });
  const [visible, setVisible] = useState(false);
  const targetTilt = useRef({
    rotateX: 0,
    rotateY: 0,
    highlightX: 50,
    highlightY: 50,
  });
  const currentTilt = useRef({
    rotateX: 0,
    rotateY: 0,
    highlightX: 50,
    highlightY: 50,
  });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 120);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    targetTilt.current = {
      rotateX: -y * 15,
      rotateY: x * 15,
      highlightX: (x + 0.5) * 100,
      highlightY: (y + 0.5) * 100,
    };
  }, []);

  const handleMouseLeave = useCallback(() => {
    targetTilt.current = {
      rotateX: 0,
      rotateY: 0,
      highlightX: 50,
      highlightY: 50,
    };
  }, []);

  useEffect(() => {
    const animate = () => {
      const lerp = 0.06;
      currentTilt.current.rotateX +=
        (targetTilt.current.rotateX - currentTilt.current.rotateX) * lerp;
      currentTilt.current.rotateY +=
        (targetTilt.current.rotateY - currentTilt.current.rotateY) * lerp;
      currentTilt.current.highlightX +=
        (targetTilt.current.highlightX - currentTilt.current.highlightX) * lerp;
      currentTilt.current.highlightY +=
        (targetTilt.current.highlightY - currentTilt.current.highlightY) * lerp;
      setTilt({ ...currentTilt.current });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      ref={cardRef}
      className="card-shine interactive group w-full"
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
        opacity: visible ? 1 : 0,
        transform: visible
          ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
          : "perspective(1000px) rotateY(25deg) rotateX(8deg) scale(0.85)",
        transition: visible
          ? "none"
          : "opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`relative h-full overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${project.gradient} p-8 backdrop-blur-sm`}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Specular highlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20 transition-opacity group-hover:opacity-40"
          style={{
            background: `radial-gradient(circle at ${tilt.highlightX}% ${tilt.highlightY}%, hsla(0,0%,100%,0.15), transparent 60%)`,
            transform: "translateZ(1px)",
          }}
        />

        <div
          className="relative z-10 transition-transform duration-200 ease-out"
          style={{
            transform: visible ? "translateZ(30px)" : "translateZ(0px)",
          }}
        >
          <span className="mb-2 block font-mono text-xs text-muted-foreground">
            0{index + 1}
          </span>
          <h3 className="mb-3 font-heading text-2xl font-bold text-foreground">
            {project.title}
          </h3>
          <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const parallaxHeader = useParallax(-0.06);

  return (
    <section id="projects" className="relative py-32">
      <div className="container relative z-10 mx-auto max-w-6xl px-6">
        <div ref={parallaxHeader} className="text-center">
          <RevealText
            tag="h2"
            className="mb-4 font-heading text-4xl font-bold text-foreground md:text-6xl mx-auto flex justify-center"
          >
            Selected Work
          </RevealText>
          <p
            className="mx-auto mb-8 max-w-md text-muted-foreground opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            A collection of projects that showcase my passion for creative
            development and immersive experiences.
          </p>
        </div>

        {/* CSS Grid for cards */}
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 pb-16">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
