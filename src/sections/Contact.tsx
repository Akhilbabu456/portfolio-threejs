import { useEffect, useRef, useState, useCallback } from "react";
import RevealText from "@/components/RevealText";
import { useParallax } from "@/hooks/useParallax";

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const parallaxWave1 = useParallax(-0.1);
  const parallaxWave2 = useParallax(-0.18);
  const parallaxWave3 = useParallax(-0.28);

  const hasContent = formData.name || formData.email || formData.message;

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
      { threshold: 0.05, rootMargin: "0px 0px -50px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitting(true);

      try {
        // Replace 'YOUR_ACCESS_KEY_HERE' with your actual Web3Forms access key
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: "601ce82c-398a-4d08-923a-b00a7630b667",
            name: formData.name,
            email: formData.email,
            message: formData.message,
            subject: `New Portfolio Message from ${formData.name}`,
          }),
        });

        const result = await response.json();
        if (result.success) {
          setSubmitted(true);
          setFormData({ name: "", email: "", message: "" });
          setTimeout(() => setSubmitted(false), 5000);
        } else {
          console.error("Form submission error:", result);
          alert("Oops! Something went wrong. Please try again later.");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        alert("Unable to send message. Please check your connection.");
      } finally {
        setSubmitting(false);
      }
    },
    [formData],
  );

  const handleRipple = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const circle = document.createElement("span");
    circle.className = "ripple-circle";
    const size = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = `${size}px`;
    circle.style.left = `${e.clientX - rect.left - size / 2}px`;
    circle.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  }, []);

  const wavePath1 =
    "M0,128 C320,192 640,64 960,128 C1280,192 1600,64 1920,128 L1920,320 L0,320 Z";
  const wavePath2 =
    "M0,160 C320,96 640,224 960,160 C1280,96 1600,224 1920,160 L1920,320 L0,320 Z";
  const wavePath3 =
    "M0,192 C320,256 640,128 960,192 C1280,256 1600,128 1920,192 L1920,320 L0,320 Z";

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen py-32 overflow-hidden"
    >
      {/* Wave backgrounds */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-80">
        <div ref={parallaxWave1}>
          <svg
            viewBox="0 0 1920 320"
            className="absolute bottom-0 w-full opacity-[0.06]"
            preserveAspectRatio="none"
          >
            <path
              d={wavePath1}
              fill="hsl(258, 85%, 63%)"
              style={{ animation: "waveFloat 6s ease-in-out infinite" }}
            />
          </svg>
        </div>
        <div ref={parallaxWave2}>
          <svg
            viewBox="0 0 1920 320"
            className="absolute bottom-0 w-full opacity-[0.04]"
            preserveAspectRatio="none"
          >
            <path
              d={wavePath2}
              fill="hsl(187, 100%, 50%)"
              style={{ animation: "waveFloat 8s ease-in-out infinite reverse" }}
            />
          </svg>
        </div>
        <div ref={parallaxWave3}>
          <svg
            viewBox="0 0 1920 320"
            className="absolute bottom-0 w-full opacity-[0.03]"
            preserveAspectRatio="none"
          >
            <path
              d={wavePath3}
              fill="hsl(258, 85%, 63%)"
              style={{ animation: "waveFloat 10s ease-in-out infinite" }}
            />
          </svg>
        </div>
      </div>

      <div
        className="container relative z-10 mx-auto max-w-3xl px-6 transition-all duration-1000 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(50px)",
        }}
      >
        <div className="text-center">
          <RevealText
            tag="h2"
            className="mb-4 font-heading text-4xl font-bold text-foreground md:text-6xl"
          >
            Let's Work Together
          </RevealText>
          <p className="mb-12 text-muted-foreground">
            Have a project in mind? Let's create something extraordinary.
          </p>
        </div>

        {/* 3D Envelope */}
        <div className="mb-12 flex justify-center">
          <div
            className="relative h-24 w-36 transition-transform duration-700"
            style={{
              perspective: "400px",
              animation: "float 4s ease-in-out infinite",
            }}
          >
            {/* Envelope body */}
            <div className="absolute inset-0 rounded-lg border border-border bg-card" />
            {/* Envelope flap */}
            <div
              className="absolute left-0 right-0 top-0 h-12 origin-top rounded-t-lg border border-border bg-secondary transition-transform duration-700"
              style={{
                transformStyle: "preserve-3d",
                transform: hasContent ? "rotateX(-180deg)" : "rotateX(0deg)",
                clipPath: "polygon(0 0, 50% 100%, 100% 0)",
              }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {(["name", "email", "message"] as const).map((field) => {
            const isActive = focusedField === field || formData[field];
            const isTextarea = field === "message";
            const Tag = isTextarea ? "textarea" : "input";

            return (
              <div key={field} className="group relative">
                <label
                  className="absolute left-0 text-sm text-muted-foreground transition-all duration-300 pointer-events-none"
                  style={{
                    transform: isActive
                      ? "translateY(-24px) scale(0.8)"
                      : "translateY(8px) scale(1)",
                    color: isActive ? "hsl(var(--primary))" : undefined,
                    transformOrigin: "left",
                  }}
                >
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                <Tag
                  className="w-full border-0 border-b border-border bg-transparent py-2 text-foreground outline-none placeholder-transparent transition-colors focus:border-primary"
                  value={formData[field]}
                  onChange={(e: any) =>
                    setFormData((prev) => ({
                      ...prev,
                      [field]: e.target.value,
                    }))
                  }
                  onFocus={() => setFocusedField(field)}
                  onBlur={() => setFocusedField(null)}
                  rows={isTextarea ? 4 : undefined}
                  style={{ resize: isTextarea ? "none" : undefined }}
                />
                {/* Animated underline */}
                <div
                  className="absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 bg-primary transition-transform duration-300"
                  style={{
                    width: "100%",
                    transform: `translateX(-50%) scaleX(${focusedField === field ? 1 : 0})`,
                    boxShadow:
                      focusedField === field
                        ? "0 0 8px hsla(258,85%,63%,0.4)"
                        : "none",
                  }}
                />
              </div>
            );
          })}

          <div className="flex justify-center pt-4">
            <button
              type="submit"
              className="interactive btn-ripple relative overflow-hidden rounded-lg bg-primary px-8 py-3 font-heading text-sm font-semibold text-primary-foreground transition-all hover:scale-105 disabled:opacity-50"
              onClick={handleRipple}
              disabled={submitting || submitted}
            >
              {submitting ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      strokeDasharray="56"
                      strokeDashoffset="14"
                    />
                  </svg>
                  Sending...
                </span>
              ) : submitted ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Sent!
                </span>
              ) : (
                "Send Message"
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
