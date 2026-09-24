import { ArrowRight, Leaf, Lock, Sparkles, Star, Heart, Waves, Flower2, MapPin, Instagram } from "lucide-react";
import { Link } from "wouter";
import heroImg from "@/assets/images/hero.png";
import botanicalImg from "@/assets/images/botanical.png";
import curlsImg from "@/assets/images/all-textures.avif";
import balayageImg from "@/assets/images/vegan-colour-balayage.jpg";
import bobImg from "@/assets/images/hair-treatments.webp";
import blowoutImg from "@/assets/images/precision-cuts-styling.jpg";

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-background animate-in fade-in duration-700">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-32 md:pt-44 overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Urban Hair Salon Interior"
            className="w-full h-full object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/40 md:to-primary/20" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 xl:col-span-6">
            <div className="inline-flex items-center gap-3 border border-accent/60 bg-primary/60 px-4 py-3 mb-7 opacity-0 animate-[fadeInUp_1s_ease-out_0.3s_forwards]">
              <span className="font-serif text-2xl leading-none text-accent">15%</span>
              <span className="w-px h-8 bg-accent/50" aria-hidden="true" />
              <span className="text-[10px] md:text-xs uppercase tracking-[0.16em] text-primary-foreground font-medium">
                Off for first-time visitors
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif leading-[1.05] mb-6 text-primary-foreground opacity-0 animate-[fadeInUp_1s_ease-out_0.4s_forwards]">
              Urban Hair Cabbagetown: Toronto Hair Salon <br />
              <span className="text-accent italic font-light">for All Textures</span>
            </h1>

            <div className="w-24 h-px bg-accent mb-8 opacity-0 animate-[fadeInUp_1s_ease-out_0.5s_forwards]" />
            
            <p className="text-lg md:text-xl text-primary-foreground/85 mb-10 leading-relaxed font-light max-w-lg opacity-0 animate-[fadeInUp_1s_ease-out_0.6s_forwards]">
              A private, boutique hair-spa sanctuary offering expert personalized care. Specializing in curly hair and exclusively vegan color.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-6 mb-10 opacity-0 animate-[fadeInUp_1s_ease-out_0.7s_forwards]">
              {[
                { icon: Sparkles, label: "Curly Specialist" },
                { icon: Waves, label: "All Textures" },
                { icon: Leaf, label: "Vegan Colour" },
                { icon: Lock, label: "Hijabi Room" },
                { icon: Flower2, label: "Organic Care" },
              ].map((f, i, arr) => (
                <div key={f.label} className="flex items-center gap-x-4">
                  <div className="flex flex-col items-center text-center gap-2 w-[80px]">
                    <f.icon className="w-6 h-6 text-accent" strokeWidth={1.3} />
                    <span className="text-[10px] uppercase tracking-[0.15em] text-primary-foreground/80 font-medium leading-tight">
                      {f.label}
                    </span>
                  </div>
                  {i < arr.length - 1 && (
                    <span className="hidden sm:block w-px h-10 bg-primary-foreground/20" />
                  )}
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 opacity-0 animate-[fadeInUp_1s_ease-out_0.8s_forwards]">
              <Link
                href="/booking"
                className="w-full sm:w-auto text-center bg-accent text-white px-10 py-4 rounded-none font-semibold hover:bg-accent/90 transition-colors uppercase tracking-widest text-sm shadow-xl"
                data-testid="hero-book-button"
              >
                Book Appointment
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto text-center group flex items-center justify-center gap-3 text-primary-foreground font-medium hover:text-accent transition-colors uppercase tracking-widest text-sm"
                data-testid="hero-services-button"
              >
                Explore Services
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>

            <div className="flex items-center gap-2 mt-10 opacity-0 animate-[fadeInUp_1s_ease-out_0.9s_forwards]">
              <MapPin className="w-4 h-4 text-accent" />
              <span className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">
                Proudly located in Cabbagetown
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Luxurious Care Value Band */}
      <section className="relative bg-secondary py-20 md:py-24 overflow-hidden">
        <img
          src={botanicalImg}
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute left-0 bottom-0 w-44 lg:w-60 opacity-80 -translate-x-4 translate-y-4 pointer-events-none select-none"
        />
        <img
          src={botanicalImg}
          alt=""
          aria-hidden="true"
          className="hidden lg:block absolute right-0 top-0 w-40 opacity-50 translate-x-6 -translate-y-6 -scale-x-100 pointer-events-none select-none"
        />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-2xl md:text-3xl font-serif tracking-wide text-primary mb-3 uppercase">
              Luxurious Care. Visible Results.
            </h2>
            <p className="font-serif italic text-lg md:text-xl text-accent">
              For hair that feels as good as it looks.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x divide-primary/15 max-w-5xl mx-auto">
            {[
              { icon: Leaf, title: "Organic & Vegan", desc: "Clean, cruelty-free colour lines that respect your hair and the planet." },
              { icon: Heart, title: "Expert, Personalized", desc: "Unhurried, one-on-one care tailored to you in a private, intimate setting." },
              { icon: Sparkles, title: "Healthy, Lasting Beauty", desc: "Results that protect your hair's integrity and keep it shining for the long run." },
            ].map((v) => (
              <div key={v.title} className="flex flex-col items-center text-center px-6">
                <div className="w-12 h-12 rounded-full border border-accent/40 flex items-center justify-center mb-5">
                  <v.icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">{v.title}</h3>
                <p className="text-sm font-light text-muted-foreground leading-relaxed max-w-[240px]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inclusive / All Textures Section */}
      <section className="py-24 md:py-32 overflow-hidden bg-background">
        <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/10 translate-x-4 translate-y-4 -z-10"></div>
            <img 
              src={curlsImg} 
              alt="Natural curly hair" 
              className="w-full aspect-[4/5] object-cover shadow-lg"
            />
            <div className="absolute -bottom-8 -right-8 bg-primary text-primary-foreground p-8 max-w-[280px] shadow-2xl hidden md:block">
              <Star className="w-8 h-8 text-accent mb-4" />
              <p className="font-serif text-xl leading-snug">"She truly understands how to shape and treat curls. A rare find."</p>
            </div>
          </div>
          
          <div className="lg:pl-12">
            <h2 className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-accent mb-4">Our Philosophy</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-primary leading-tight mb-8">
              All Hair Textures.<br />
              <span className="italic text-primary/80">All Are Welcome.</span>
            </h3>
            <p className="text-lg text-primary/70 font-light leading-relaxed mb-6">
              Your hair is deeply personal. We don't believe in one-size-fits-all approaches or forcing hair into submission. Instead, we celebrate the natural fabric of your hair.
            </p>
            <p className="text-lg text-primary/70 font-light leading-relaxed mb-10">
              Whether your hair is pin-straight, wavy, or tightly coiled, our studio is designed to be a safe, welcoming sanctuary where you feel seen, heard, and beautifully cared for.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 text-primary font-semibold uppercase tracking-widest text-sm hover:text-accent transition-colors group border-b border-primary pb-1 hover:border-accent"
            >
              Read Our Story
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Showcase Cards */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-accent mb-4">Our Offerings</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-primary leading-tight">Artistry & Technique</h3>
            </div>
            <Link
              href="/services"
              className="bg-transparent border border-primary text-primary px-8 py-3 uppercase tracking-widest text-xs font-semibold hover:bg-primary hover:text-white transition-all"
            >
              Full Service Menu
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/services" className="group block relative overflow-hidden bg-background shadow-md hover:shadow-xl transition-all duration-500">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={blowoutImg} alt="Cuts & Styling" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-8">
                <h4 className="text-2xl font-serif text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">Precision Cuts & Styling</h4>
                <p className="text-white/80 text-sm font-light opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300 delay-100">
                  Tailored to your face shape, lifestyle, and natural texture.
                </p>
              </div>
            </Link>

            <Link href="/services" className="group block relative overflow-hidden bg-background shadow-md hover:shadow-xl transition-all duration-500">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={balayageImg} alt="Vibrant vegan hair colour at Urban Hair Cabbagetown" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-8">
                <h4 className="text-2xl font-serif text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">Vegan Colour & Balayage</h4>
                <p className="text-white/80 text-sm font-light opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300 delay-100">
                  Healthy, vibrant, dimensional colour using organic ingredients.
                </p>
              </div>
            </Link>

            <Link href="/services" className="group block relative overflow-hidden bg-background shadow-md hover:shadow-xl transition-all duration-500">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={bobImg} alt="Smooth keratin-treated hair" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-8">
                <h4 className="text-2xl font-serif text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">Hair Treatments</h4>
                <p className="text-white/80 text-sm font-light opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300 delay-100">
                  Restorative, nourishing treatments that bring your hair back to health and shine.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Follow Along — Social */}
      <section className="py-24 px-6 bg-primary text-primary-foreground text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="container mx-auto max-w-2xl relative z-10 flex flex-col items-center">
          <span className="text-accent font-sans text-xs font-semibold tracking-[0.25em] uppercase mb-4">Follow Along</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-5">See Our Latest Work</h2>
          <p className="text-primary-foreground/80 font-light mb-10 max-w-md">
            Step inside the studio and explore transformations, textures, and colour on Instagram and TikTok.
          </p>
          <p className="font-serif italic text-accent text-xl md:text-2xl mb-10">@urban_hair_cabbagetown_toronto</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/urban_hair_cabbagetown_toronto/"
              target="_blank"
              rel="noreferrer"
              data-testid="social-instagram"
              className="group inline-flex items-center gap-3 bg-accent text-white px-8 py-4 font-semibold uppercase tracking-widest text-sm hover:bg-accent/90 transition-colors shadow-xl"
            >
              <Instagram className="w-5 h-5" strokeWidth={1.6} />
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/@Urbanhair.ca"
              target="_blank"
              rel="noreferrer"
              data-testid="social-tiktok"
              className="group inline-flex items-center gap-3 border border-primary-foreground/30 text-primary-foreground px-8 py-4 font-semibold uppercase tracking-widest text-sm hover:border-accent hover:text-accent transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.5 3c.3 2.2 1.6 3.9 3.8 4.2v2.6c-1.3.1-2.6-.2-3.8-.9v5.9c0 3.3-2.5 5.7-5.6 5.7C7.7 20.5 5.4 18 5.6 14.9c.2-2.7 2.4-4.7 5.1-4.6.4 0 .8.1 1.2.2v2.7c-.4-.1-.7-.2-1.1-.2-1.4-.1-2.6 1-2.6 2.4 0 1.4 1.1 2.5 2.5 2.5 1.5 0 2.6-1.2 2.6-2.7V3h3.2z" />
              </svg>
              TikTok
            </a>
          </div>
        </div>
      </section>

      {/* Featured In */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-black leading-tight">
              Voted as the <span className="text-accent font-sans font-bold">No.&nbsp;1</span> Hair Salon in Toronto
            </h2>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-24">
            <a href="https://clevercanadian.ca/top-hair-salons-toronto" target="_blank" rel="noreferrer" className="group flex flex-col items-center gap-2 transition-all hover:-translate-y-1">
              <span className="font-serif text-2xl text-black">Clever Canadian</span>
              <span className="text-xs uppercase tracking-widest text-black">Top Hair Salons</span>
            </a>
            
            <a href="https://www.thebesttoronto.com/best-hair-salons-toronto/" target="_blank" rel="noreferrer" className="group flex flex-col items-center gap-2 transition-all hover:-translate-y-1">
              <span className="font-serif text-2xl text-black">The Best Toronto</span>
              <span className="text-xs uppercase tracking-widest text-black">Best Hair Salons</span>
            </a>
            
            <a href="https://www.thebesttoronto.com/top-hair-colorists-toronto/" target="_blank" rel="noreferrer" className="group flex flex-col items-center gap-2 transition-all hover:-translate-y-1">
              <span className="font-serif text-2xl text-black">The Best Toronto</span>
              <span className="text-xs uppercase tracking-widest text-black">Top Hair Colorists</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
