import { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Instagram, Clock, ArrowRight, Check } from "lucide-react";
import heroImg from "@/assets/images/hero.png";
import productsImg from "@/assets/images/products.png";
import toolsImg from "@/assets/images/tools.png";
import textureImg from "@/assets/images/texture.png";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col w-full selection:bg-primary/20">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-border py-4 shadow-sm"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("hero")}>
            <img src="/logo.jpg" alt="Urban Hair Cabbagetown" className="w-10 h-10 rounded-full object-cover" />
            <span className="font-serif font-semibold text-lg tracking-wide hidden md:inline-block">
              Urban Hair
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button onClick={() => scrollTo("about")} className="hover:text-primary/70 transition-colors">Studio</button>
            <button onClick={() => scrollTo("philosophy")} className="hover:text-primary/70 transition-colors">Philosophy</button>
            <button onClick={() => scrollTo("gallery")} className="hover:text-primary/70 transition-colors">Gallery</button>
            <button onClick={() => scrollTo("contact")} className="hover:text-primary/70 transition-colors">Contact</button>
          </nav>
          <button
            onClick={() => scrollTo("contact")}
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-transform hover:-translate-y-0.5"
          >
            Book Session
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="hero" className="relative min-h-[90dvh] flex items-center pt-24 pb-12 overflow-hidden">
          <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-6 animate-in slide-in-from-bottom-8 duration-1000 fade-in fill-mode-both text-primary">
                A sanctuary for<br />
                <span className="italic text-primary/80">your hair journey.</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground/80 mb-10 leading-relaxed max-w-lg animate-in slide-in-from-bottom-8 duration-1000 delay-200 fade-in fill-mode-both">
                I appreciate the opportunity to be a part of your journey. I'm dedicated to assisting you in reaching your hair goals using the finest organic products for beautiful color and texture.
              </p>
              <div className="flex flex-wrap items-center gap-6 animate-in slide-in-from-bottom-8 duration-1000 delay-300 fade-in fill-mode-both">
                <button
                  onClick={() => scrollTo("contact")}
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-primary/90 transition-all hover:gap-3"
                >
                  Book Your Visit <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollTo("about")}
                  className="text-primary font-medium hover:text-primary/70 transition-colors"
                >
                  Discover the Studio
                </button>
              </div>
            </div>
            <div className="relative h-[60vh] md:h-[80vh] w-full rounded-2xl overflow-hidden animate-in slide-in-from-right-16 duration-1000 delay-500 fade-in fill-mode-both">
              <img
                src={heroImg}
                alt="Beautiful sunlit hair spa interior"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>
          {/* Background decorative blob */}
          <div className="absolute top-1/4 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl -z-10 mix-blend-multiply" />
        </section>

        {/* Philosophy / About */}
        <section id="philosophy" className="py-24 bg-card">
          <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
               <img src={productsImg} alt="Organic hair products" className="w-full h-full object-cover" />
            </div>
            <div className="order-1 md:order-2">
              <span className="text-sm uppercase tracking-widest font-semibold text-primary/60 mb-4 block">The Philosophy</span>
              <h2 className="text-4xl md:text-5xl mb-8">Finest organic products.</h2>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                Every appointment is a dedicated session crafted around your unique needs. We don't rush, and we don't compromise on quality.
              </p>
              <p className="text-lg text-foreground/80 mb-10 leading-relaxed">
                By exclusively using premium organic products, we ensure your hair receives the nourishment it deserves while achieving stunning, lasting color and texture without harsh chemicals.
              </p>
              <ul className="space-y-4">
                {[
                  "Personalized one-on-one attention",
                  "Premium organic color and treatments",
                  "Relaxing, intimate studio environment",
                  "Focus on long-term hair health"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground/80">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Details / Gallery */}
        <section id="gallery" className="py-24">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm uppercase tracking-widest font-semibold text-primary/60 mb-4 block">The Studio</span>
              <h2 className="text-4xl md:text-5xl">Crafted for comfort.</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 relative h-[400px] rounded-2xl overflow-hidden group">
                <img src={textureImg} alt="Beautiful hair texture" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="relative h-[400px] rounded-2xl overflow-hidden group">
                <img src={toolsImg} alt="Styling tools" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Booking */}
        <section id="contact" className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl md:text-5xl text-primary-foreground mb-6">Let's begin your hair journey.</h2>
                <p className="text-primary-foreground/80 text-lg mb-12 max-w-md">
                  For bookings, please text with your request, or reach out via email. I look forward to welcoming you to the studio.
                </p>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl mb-1">Call or Text</h3>
                      <p className="text-primary-foreground/80 mb-1">Cell: 647-995-5467 <span className="text-sm bg-primary-foreground/20 px-2 py-0.5 rounded ml-2">Preferred for bookings</span></p>
                      <p className="text-primary-foreground/80">Work: 647-438-8115</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl mb-1">Location</h3>
                      <p className="text-primary-foreground/80">200A Carlton St<br />Toronto, ON M5A 2L1</p>
                      <p className="text-primary-foreground/60 text-sm mt-1">Nestled in the heart of Cabbagetown</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl mb-1">Email</h3>
                      <p className="text-primary-foreground/80">urbanhairto@gmail.com</p>
                      <p className="text-primary-foreground/80">hairspa77@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-background text-foreground p-10 rounded-3xl shadow-xl">
                <h3 className="font-serif text-3xl mb-8">Studio Hours</h3>
                <div className="space-y-4">
                  {[
                    { day: "Monday", hours: "Closed" },
                    { day: "Tuesday", hours: "10:00 AM – 6:00 PM" },
                    { day: "Wednesday", hours: "By Appointment Only" },
                    { day: "Thursday", hours: "10:00 AM – 6:00 PM" },
                    { day: "Friday", hours: "10:00 AM – 6:00 PM" },
                    { day: "Saturday", hours: "10:00 AM – 6:00 PM" },
                    { day: "Sunday", hours: "11:00 AM – 3:00 PM" },
                  ].map((schedule, i) => (
                    <div key={i} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                      <span className="font-medium text-foreground/90">{schedule.day}</span>
                      <span className="text-foreground/70">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-10 pt-8 border-t border-border flex items-center justify-between">
                  <span className="font-medium">Follow on Instagram</span>
                  <a href="https://instagram.com/urban_hair.ca" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-primary hover:text-primary/70 transition-colors">
                    @urban_hair.ca <Instagram className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-primary py-8 border-t border-primary-foreground/10 text-center text-primary-foreground/60 text-sm">
        <div className="container mx-auto px-6">
          <p>&copy; {new Date().getFullYear()} Urban Hair Cabbagetown. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
