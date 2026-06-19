import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Nav() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  // Transparent, light-text mode only over the Home hero (before scrolling).
  // Every other page has a light top, so the nav must stay solid there.
  const transparent = location === "/" && !scrolled;

  return (
    <header 
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        transparent ? "bg-transparent py-4" : "bg-background/95 backdrop-blur-md shadow-sm py-2"
      }`}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="group inline-flex items-baseline gap-x-2 md:gap-x-2.5">
          <span className={`font-serif font-medium text-3xl md:text-[2.2rem] tracking-[0.06em] [font-variant:small-caps] transition-colors group-hover:text-accent ${
            transparent ? "text-primary-foreground" : "text-primary"
          }`}>
            Urban
          </span>
          <span className="inline-flex flex-col leading-[0.9]">
            <span className={`font-serif font-medium text-3xl md:text-[2.2rem] tracking-[0.06em] [font-variant:small-caps] transition-colors group-hover:text-accent ${
              transparent ? "text-primary-foreground" : "text-primary"
            }`}>
              Hair
            </span>
            <span className={`block w-full h-px my-1 transition-colors ${
              transparent ? "bg-white" : "bg-primary/40"
            }`} />
            <span className={`font-serif text-sm md:text-base tracking-wide transition-colors ${
              transparent ? "text-primary-foreground" : "text-primary"
            }`}>
              Cabbagetown
            </span>
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-widest uppercase">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={`transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-accent after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left ${
                location === link.href
                  ? "text-accent after:scale-x-100"
                  : transparent
                    ? "text-primary-foreground hover:text-accent"
                    : "text-primary hover:text-accent"
              }`}
              data-testid={`nav-link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
          <Link 
            href="/booking" 
            className={`px-7 py-3 rounded-none text-xs font-semibold transition-colors uppercase tracking-[0.2em] shadow-sm ${
              transparent
                ? "bg-accent text-white hover:bg-accent/90"
                : "bg-primary text-primary-foreground hover:bg-accent"
            }`}
            data-testid="nav-book-button"
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button 
          className={`md:hidden p-2 hover:text-accent transition-colors ${
            transparent ? "text-primary-foreground" : "text-primary"
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          data-testid="mobile-menu-toggle"
        >
          {isOpen ? <X className="h-7 w-7" strokeWidth={1.5} /> : <Menu className="h-7 w-7" strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        id="mobile-nav"
        aria-hidden={!isOpen}
        className={`md:hidden absolute top-full left-0 w-full bg-background border-t border-border overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[400px] opacity-100 shadow-xl' : 'max-h-0 opacity-0 invisible pointer-events-none'}`}
      >
        <div className="py-6 px-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={`text-lg font-serif uppercase tracking-widest ${location === link.href ? "text-accent" : "text-primary"}`}
            >
              {link.label}
            </Link>
          ))}
          <Link 
            href="/booking" 
            className="bg-primary text-primary-foreground px-6 py-4 mt-4 rounded-none text-center text-sm font-medium hover:bg-accent transition-colors uppercase tracking-widest block shadow-sm"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
