import { Instagram } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border py-12 text-foreground mt-auto">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-serif text-xl mb-4 uppercase tracking-wider">Urban Hair Cabbagetown</h3>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed mb-6">
            A private boutique studio nestled in the heart of Toronto's historic Cabbagetown neighbourhood, specializing in all hair textures.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://www.instagram.com/urban_hair_cabbagetown_toronto/" 
              target="_blank" 
              rel="noreferrer"
              className="text-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm"
              data-testid="footer-instagram"
            >
              <Instagram className="h-5 w-5" />
              <span>@urban_hair_cabbagetown_toronto</span>
            </a>
          </div>
        </div>
        
        <div>
          <h3 className="font-sans font-semibold text-sm mb-4 uppercase tracking-widest text-muted-foreground">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">About Studio</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact & Hours</Link></li>
            <li><Link href="/booking" className="hover:text-primary transition-colors">Book Online</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-sans font-semibold text-sm mb-4 uppercase tracking-widest text-muted-foreground">Visit Us</h3>
          <address className="not-italic text-sm text-foreground space-y-2">
            <p>200A Carlton St</p>
            <p>Toronto, ON M5A 2L1</p>
            <p className="pt-2">Text: 647-995-5467</p>
            <p>Email: urbanhairto@gmail.com</p>
          </address>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-border/50 text-center text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Urban Hair Cabbagetown. All rights reserved.</p>
      </div>
    </footer>
  );
}
