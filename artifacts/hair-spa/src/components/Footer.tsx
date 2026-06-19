import { Instagram, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 md:py-24 mt-auto relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 relative z-10">
        
        <div className="md:col-span-5">
          <h3 className="font-serif text-3xl mb-6 tracking-wide text-primary-foreground">Urban Hair Cabbagetown</h3>
          <p className="text-primary-foreground/70 max-w-sm text-base leading-relaxed mb-8 font-sans font-light">
            A private boutique sanctuary in Toronto's historic Cabbagetown. "House of All Textures" offering personalized, organic care in an intimate setting.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://www.instagram.com/urban_hair_cabbagetown_toronto/" 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-accent hover:border-accent hover:text-white transition-all duration-300"
              data-testid="footer-instagram"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.tiktok.com/@urban_hair_cabbagetown_toronto"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-accent hover:border-accent hover:text-white transition-all duration-300"
              data-testid="footer-tiktok"
              aria-label="TikTok"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.5 3c.3 2.2 1.6 3.9 3.8 4.2v2.6c-1.3.1-2.6-.2-3.8-.9v5.9c0 3.3-2.5 5.7-5.6 5.7C7.7 20.5 5.4 18 5.6 14.9c.2-2.7 2.4-4.7 5.1-4.6.4 0 .8.1 1.2.2v2.7c-.4-.1-.7-.2-1.1-.2-1.4-.1-2.6 1-2.6 2.4 0 1.4 1.1 2.5 2.5 2.5 1.5 0 2.6-1.2 2.6-2.7V3h3.2z" />
              </svg>
            </a>
          </div>
        </div>
        
        <div className="md:col-span-3">
          <h3 className="font-sans font-semibold text-xs mb-6 uppercase tracking-[0.2em] text-accent">Studio</h3>
          <ul className="space-y-4 text-sm font-light text-primary-foreground/80">
            <li><Link href="/" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full opacity-0 -ml-3 transition-all"></span>Home</Link></li>
            <li><Link href="/services" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full opacity-0 -ml-3 transition-all"></span>Services Menu</Link></li>
            <li><Link href="/about" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full opacity-0 -ml-3 transition-all"></span>Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full opacity-0 -ml-3 transition-all"></span>Contact & Hours</Link></li>
            <li><Link href="/booking" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full opacity-0 -ml-3 transition-all"></span>Book Appointment</Link></li>
          </ul>
        </div>
        
        <div className="md:col-span-4">
          <h3 className="font-sans font-semibold text-xs mb-6 uppercase tracking-[0.2em] text-accent">Connect</h3>
          <address className="not-italic text-sm text-primary-foreground/80 space-y-4 font-light">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />
              <p>200A Carlton St<br />Toronto, ON M5A 2L1</p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <p>Text/Call: 647-995-5467</p>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-accent shrink-0" />
              <p>urbanhairto@gmail.com</p>
            </div>
          </address>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light tracking-wide text-primary-foreground/50 relative z-10">
        <p>&copy; {new Date().getFullYear()} Urban Hair Cabbagetown. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <span>House of All Textures</span>
          <span className="w-1 h-1 bg-accent rounded-full"></span>
          <span>Vegan & Organic</span>
        </div>
      </div>
    </footer>
  );
}
