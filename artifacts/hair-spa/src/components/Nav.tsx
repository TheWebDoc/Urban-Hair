import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Nav() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="font-serif font-semibold text-xl tracking-wide uppercase">Urban Hair</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={`transition-colors hover:text-primary ${location === link.href ? "text-primary font-semibold" : "text-foreground"}`}
              data-testid={`nav-link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
          <Link 
            href="/booking" 
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-none text-sm font-medium hover:bg-primary/90 transition-colors uppercase tracking-wider"
            data-testid="nav-book-button"
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="mobile-menu-toggle"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-white py-4 px-6 flex flex-col gap-4 shadow-lg absolute w-full left-0 top-20">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={`text-base py-2 ${location === link.href ? "text-primary font-semibold" : "text-foreground"}`}
            >
              {link.label}
            </Link>
          ))}
          <Link 
            href="/booking" 
            className="bg-primary text-primary-foreground px-6 py-3 mt-2 rounded-none text-center font-medium hover:bg-primary/90 transition-colors uppercase tracking-wider block"
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}
