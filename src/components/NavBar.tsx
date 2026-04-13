import { useEffect, useState } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      const sections = ['about', 'projects', 'skills', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          setActiveSection(sections[i]);
          return;
        }
      }
      setActiveSection('');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className="fixed left-0 right-0 top-0 z-[100] flex items-center justify-between px-8 py-6 pointer-events-none">
        {/* Logo */}
        <a href="#hero" onClick={(e) => handleClick(e, '#hero')} className="pointer-events-auto interactive relative z-[101] font-heading text-lg font-bold text-foreground">
          AB<span className="text-gradient">.</span>
        </a>

        {/* Right side container */}
        <div className="pointer-events-auto relative flex items-center h-12 justify-end w-full max-w-lg">
          
          {/* Regular Links (visible when at top) */}
          <div 
            className={`absolute right-0 flex items-center gap-8 transition-all duration-500 ease-out origin-right ${
              scrolled || isOpen ? 'pointer-events-none translate-x-4 opacity-0' : 'opacity-100 translate-x-0'
            }`}
          >
            {navLinks.map(({ label, href }) => {
              const isActive = activeSection === href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => handleClick(e, href)}
                  className="interactive group relative flex items-center gap-2 font-heading text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-primary transition-all duration-300"
                    style={{
                      transform: isActive ? 'scale(1)' : 'scale(0)',
                      opacity: isActive ? 1 : 0,
                    }}
                  />
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    {label}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Menu Toggle Button */}
          <button
            className={`absolute right-0 interactive z-[101] flex h-12 w-12 flex-col items-center justify-center rounded-full transition-all duration-500 ease-out hover:bg-card/20 ${
              scrolled || isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 pointer-events-none -translate-y-4'
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="flex w-5 flex-col items-end gap-1.5">
              <span className={`block h-[2px] bg-foreground transition-all duration-300 ${isOpen ? 'w-5 translate-y-[8px] rotate-45' : 'w-5'}`} />
              <span className={`block h-[2px] bg-foreground transition-all duration-300 ${isOpen ? 'w-0 opacity-0' : 'w-5'}`} />
              <span className={`block h-[2px] bg-foreground transition-all duration-300 ${isOpen ? 'w-5 -translate-y-[8px] -rotate-45' : 'w-3'}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Full-Screen Overlay Menu */}
      <div 
        className={`fixed inset-0 z-[90] flex items-center justify-center bg-background transition-all duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {navLinks.map(({ label, href }, i) => {
            const isActive = activeSection === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                onClick={(e) => handleClick(e, href)}
                className={`interactive group relative flex items-center gap-4 font-heading tracking-wide transition-all hover:text-primary ${
                  isActive ? 'text-primary' : 'text-foreground'
                }`}
                style={{
                  fontSize: 'clamp(2rem, 5vw, 4rem)',
                  fontWeight: 700,
                  transform: isOpen ? 'translateY(0)' : 'translateY(50px)',
                  opacity: isOpen ? 1 : 0,
                  transition: `all 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.1}s`,
                }}
              >
                <span
                  className="h-3 w-3 rounded-full bg-primary transition-all duration-300"
                  style={{
                    transform: isActive ? 'scale(1)' : 'scale(0)',
                    opacity: isActive ? 1 : 0,
                  }}
                />
                <span className="transition-transform duration-200 group-hover:translate-x-2">
                  {label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default NavBar;
