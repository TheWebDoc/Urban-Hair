import { ArrowRight, Leaf, Lock, Sparkles, Scissors, Flower2, Calendar } from "lucide-react";
import { Link } from "wouter";
import heroImg from "@/assets/images/hero.png";
import curlsImg from "@/assets/images/cut-curls.png";
import balayageImg from "@/assets/images/cut-balayage.png";
import bobImg from "@/assets/images/cut-bob.png";
import wavesImg from "@/assets/images/cut-waves.png";
import blowoutImg from "@/assets/images/cut-blowout.png";
import colorImg from "@/assets/images/cut-color.png";

export default function Home() {
  return (
    <div className="flex flex-col w-full animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-32 overflow-hidden bg-white">
        <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-xl z-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] mb-6 text-foreground">
              House of All Textures
            </h1>
            <p className="text-lg md:text-xl text-primary font-medium mb-6 uppercase tracking-wider text-sm">
              Curly Hair Specialist · Toronto's Cabbagetown
            </p>
            <p className="text-lg text-foreground/80 mb-10 leading-relaxed font-light">
              I'm dedicated to helping you reach your hair goals using the finest vegan, organic products for beautiful color and texture.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/booking"
                className="w-full sm:w-auto text-center bg-primary text-primary-foreground px-8 py-4 rounded-none font-medium hover:bg-primary/90 transition-colors uppercase tracking-widest text-sm"
                data-testid="hero-book-button"
              >
                Book Now
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto text-center bg-transparent border-2 border-foreground text-foreground px-8 py-4 rounded-none font-medium hover:bg-foreground hover:text-white transition-colors uppercase tracking-widest text-sm"
                data-testid="hero-services-button"
              >
                View Services
              </Link>
            </div>
          </div>
          <div className="relative h-[50vh] lg:h-[70vh] w-full">
            <img
              src={heroImg}
              alt="Urban Hair Salon Interior"
              className="w-full h-full object-cover object-center grayscale-[20%]"
            />
          </div>
        </div>
      </section>

      {/* Badges Strip */}
      <section className="bg-secondary py-12 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="flex flex-col items-center gap-3 px-4 pt-4 md:pt-0">
              <Sparkles className="w-8 h-8 text-primary" strokeWidth={1.5} />
              <h3 className="font-serif text-lg font-bold">Curly Hair Specialist</h3>
            </div>
            <div className="flex flex-col items-center gap-3 px-4 pt-4 md:pt-0">
              <Lock className="w-8 h-8 text-primary" strokeWidth={1.5} />
              <h3 className="font-serif text-lg font-bold">Private Room Available for Women with Hijabs</h3>
            </div>
            <div className="flex flex-col items-center gap-3 px-4 pt-4 md:pt-0">
              <Leaf className="w-8 h-8 text-primary" strokeWidth={1.5} />
              <h3 className="font-serif text-lg font-bold">Vegan Colour Line — A Healthy Choice</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Featured In */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif">As Featured In</h2>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-6"></div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a href="https://clevercanadian.ca/top-hair-salons-toronto" target="_blank" rel="noreferrer" className="flex-1 group block border border-border p-6 hover:border-primary transition-colors flex items-center justify-between">
              <span className="font-medium text-sm uppercase tracking-wide">Clever Canadian</span>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground text-sm hidden lg:inline">Top Hair Salons</span>
                <ArrowRight className="w-4 h-4 text-primary transform group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
            
            <a href="https://www.thebesttoronto.com/best-hair-salons-toronto/" target="_blank" rel="noreferrer" className="flex-1 group block border border-border p-6 hover:border-primary transition-colors flex items-center justify-between">
              <span className="font-medium text-sm uppercase tracking-wide">The Best Toronto</span>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground text-sm hidden lg:inline">Best Hair Salons</span>
                <ArrowRight className="w-4 h-4 text-primary transform group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
            
            <a href="https://www.thebesttoronto.com/top-hair-colorists-toronto/" target="_blank" rel="noreferrer" className="flex-1 group block border border-border p-6 hover:border-primary transition-colors flex items-center justify-between">
              <span className="font-medium text-sm uppercase tracking-wide">The Best Toronto</span>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground text-sm hidden lg:inline">Top Hair Colorists</span>
                <ArrowRight className="w-4 h-4 text-primary transform group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-serif">Our Work</h2>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-6"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img src={curlsImg} alt="Natural curls" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <span className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs uppercase tracking-widest py-2 px-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">Natural Curls</span>
            </div>
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img src={balayageImg} alt="Balayage highlights" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <span className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs uppercase tracking-widest py-2 px-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">Balayage</span>
            </div>
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img src={bobImg} alt="Sleek bob haircut" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <span className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs uppercase tracking-widest py-2 px-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">Bob Cut</span>
            </div>
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img src={wavesImg} alt="Beachy waves" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <span className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs uppercase tracking-widest py-2 px-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">Waves & Texture</span>
            </div>
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img src={blowoutImg} alt="Blowout styling" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <span className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs uppercase tracking-widest py-2 px-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">Blowout</span>
            </div>
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img src={colorImg} alt="Bold hair color" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <span className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs uppercase tracking-widest py-2 px-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">Bold Colour</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/services" className="bg-white p-10 border border-border flex flex-col items-center text-center group hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6">
                <Scissors className="w-6 h-6 text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl mb-4">Hair Services</h3>
              <p className="text-muted-foreground mb-8">Cuts, color, blowouts, extensions & more</p>
              <span className="text-sm font-medium uppercase tracking-widest border-b border-foreground pb-1 group-hover:text-primary group-hover:border-primary transition-colors mt-auto">Explore Services</span>
            </Link>
            
            <Link href="/services#spa" className="bg-white p-10 border border-border flex flex-col items-center text-center group hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6">
                <Flower2 className="w-6 h-6 text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl mb-4">Spa Treatments</h3>
              <p className="text-muted-foreground mb-8">Restorative treatments for hair health</p>
              <span className="text-sm font-medium uppercase tracking-widest border-b border-foreground pb-1 group-hover:text-primary group-hover:border-primary transition-colors mt-auto">View Treatments</span>
            </Link>
            
            <Link href="/booking" className="bg-foreground text-white p-10 flex flex-col items-center text-center group hover:bg-foreground/90 transition-colors">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6">
                <Calendar className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl mb-4">Booking</h3>
              <p className="text-white/70 mb-8">Book online or text 647-995-5467</p>
              <span className="text-sm font-medium uppercase tracking-widest border-b border-white pb-1 group-hover:text-primary group-hover:border-primary transition-colors mt-auto">Book Appointment</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Strip */}
      <section className="bg-foreground text-white py-20">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <p className="font-serif text-2xl md:text-3xl leading-relaxed">
            "Using an exclusively vegan colour line — because what goes on your hair matters as much as the result."
          </p>
        </div>
      </section>
    </div>
  );
}
