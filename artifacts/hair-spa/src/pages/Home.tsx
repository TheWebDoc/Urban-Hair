import { ArrowRight, Leaf, Lock, Sparkles, Star, Heart } from "lucide-react";
import { Link } from "wouter";
import heroImg from "@/assets/images/hero.png";
import curlsImg from "@/assets/images/cut-curls.png";
import balayageImg from "@/assets/images/cut-balayage.png";
import bobImg from "@/assets/images/cut-bob.png";
import blowoutImg from "@/assets/images/cut-blowout.png";

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-background animate-in fade-in duration-700">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-primary">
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
            <div className="inline-flex items-center gap-3 mb-8 opacity-0 animate-[fadeInUp_1s_ease-out_0.2s_forwards]">
              <span className="w-12 h-px bg-accent"></span>
              <span className="text-accent font-sans text-xs font-semibold tracking-[0.2em] uppercase">
                Toronto's Cabbagetown
              </span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif leading-[1.05] mb-8 text-primary-foreground opacity-0 animate-[fadeInUp_1s_ease-out_0.4s_forwards]">
              House of <br />
              <span className="text-accent italic font-light">All Textures</span>
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/85 mb-12 leading-relaxed font-light max-w-lg opacity-0 animate-[fadeInUp_1s_ease-out_0.6s_forwards]">
              A private, boutique hair-spa sanctuary offering expert personalized care. Specializing in curly hair and exclusively vegan color.
            </p>
            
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
          </div>
        </div>
      </section>

      {/* Feature Badges Strip */}
      <section className="bg-primary text-primary-foreground py-16 relative z-20 -mt-8 mx-6 lg:mx-12 shadow-2xl">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-primary-foreground/20 text-center">
            <div className="flex flex-col items-center gap-5 pt-6 md:pt-0 px-4 group">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6 text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl tracking-wide">Curly Hair Specialist</h3>
              <p className="text-sm font-light text-primary-foreground/70">Expert cuts & care for every wave, curl, and coil.</p>
            </div>
            
            <div className="flex flex-col items-center gap-5 pt-10 md:pt-0 px-4 group">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Lock className="w-6 h-6 text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl tracking-wide">Private Hijabi Room</h3>
              <p className="text-sm font-light text-primary-foreground/70">A dedicated, respectful space for women wearing hijabs.</p>
            </div>
            
            <div className="flex flex-col items-center gap-5 pt-10 md:pt-0 px-4 group">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Leaf className="w-6 h-6 text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl tracking-wide">Vegan & Organic</h3>
              <p className="text-sm font-light text-primary-foreground/70">Exclusive clean-ingredient colour lines for lasting health.</p>
            </div>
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
                <img src={balayageImg} alt="Vegan Colour" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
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
                <img src={bobImg} alt="Extensions & Texture" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-8">
                <h4 className="text-2xl font-serif text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">Extensions & Perms</h4>
                <p className="text-white/80 text-sm font-light opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300 delay-100">
                  Volume, length, and texture enhancements designed to look entirely natural.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured In */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <p className="text-center text-sm font-sans font-semibold uppercase tracking-[0.2em] text-primary/50 mb-10">Recognized By</p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-24">
            <a href="https://clevercanadian.ca/top-hair-salons-toronto" target="_blank" rel="noreferrer" className="group flex flex-col items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
              <span className="font-serif text-2xl text-primary">Clever Canadian</span>
              <span className="text-xs uppercase tracking-widest text-accent">Top Hair Salons</span>
            </a>
            
            <a href="https://www.thebesttoronto.com/best-hair-salons-toronto/" target="_blank" rel="noreferrer" className="group flex flex-col items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
              <span className="font-serif text-2xl text-primary">The Best Toronto</span>
              <span className="text-xs uppercase tracking-widest text-accent">Best Hair Salons</span>
            </a>
            
            <a href="https://www.thebesttoronto.com/top-hair-colorists-toronto/" target="_blank" rel="noreferrer" className="group flex flex-col items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
              <span className="font-serif text-2xl text-primary">The Best Toronto</span>
              <span className="text-xs uppercase tracking-widest text-accent">Top Hair Colorists</span>
            </a>
          </div>
        </div>
      </section>

      {/* Value Prop Strip */}
      <section className="bg-primary py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 text-center md:text-left text-primary-foreground font-light text-sm tracking-wide">
            <div className="flex items-center gap-3">
              <Leaf className="w-5 h-5 text-accent" />
              <span>Organic & Sustainable Ingredients</span>
            </div>
            <div className="hidden md:block w-1 h-1 rounded-full bg-accent/50"></div>
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-accent" />
              <span>Expert, Personalized Attention</span>
            </div>
            <div className="hidden md:block w-1 h-1 rounded-full bg-accent/50"></div>
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-accent" />
              <span>Healthy, Lasting Results</span>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
