import salonImg from "@/assets/images/salon-styling.jpg";
import rainbowImg from "@/assets/images/rainbow-hair.jpg";
import { ArrowRight, Leaf, Lock, Scissors, MapPin } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col w-full bg-background animate-in fade-in duration-700 pt-20">
      {/* Header */}
      <section className="py-16 md:py-24 px-6">
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-4 bg-secondary -z-10 transform -rotate-2 origin-bottom-right"></div>
            <img
              src={rainbowImg}
              alt="Vibrant rainbow colour work styled at Urban Hair Cabbagetown"
              className="w-full aspect-[4/5] object-cover shadow-xl"
            />
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-accent mb-4">Our Story</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 text-primary leading-tight">
              Urban Hair Cabbagetown
            </h1>
            <p className="text-xl text-primary/60 font-serif italic mb-10">House of All Textures</p>
            
            <div className="space-y-6 text-primary/80 font-light leading-relaxed text-lg mb-10">
              <p>
                Welcome to Urban Hair Cabbagetown — a private, boutique studio nestled in the heart of Toronto's historic Cabbagetown neighbourhood. 
              </p>
              <p>
                I specialize in all hair textures, with a particular passion and expertise for curly hair. Moving away from the crowded, noisy chain salon experience, my studio offers personalized, one-on-one attention in a deeply relaxed, intimate setting.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8 pt-8 border-t border-border">
              <div className="flex gap-4">
                <Leaf className="w-6 h-6 text-accent shrink-0" strokeWidth={1.5} />
                <div>
                  <h4 className="font-serif text-lg text-primary mb-2">Vegan Colour</h4>
                  <p className="text-sm font-light text-primary/70">We use an exclusively vegan, organic colour line. It’s a healthy, cruelty-free choice for your hair.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Lock className="w-6 h-6 text-accent shrink-0" strokeWidth={1.5} />
                <div>
                  <h4 className="font-serif text-lg text-primary mb-2">Private Room</h4>
                  <p className="text-sm font-light text-primary/70">We proudly offer a fully private room for women with Hijabs, ensuring comfort and respect.</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Philosophy Banner */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-background/5 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto px-6 max-w-6xl grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
          <div className="relative">
            <div className="absolute -inset-3 bg-accent/20 -z-10 transform rotate-2 origin-top-left"></div>
            <img
              src={salonImg}
              alt="Stylist styling a client's hair at Urban Hair Cabbagetown"
              className="w-full aspect-[4/5] object-cover shadow-2xl"
            />
          </div>
          <div className="text-center lg:text-left">
            <Scissors className="w-10 h-10 text-accent mb-8 opacity-80 mx-auto lg:mx-0" strokeWidth={1} />
            <p className="font-serif text-2xl md:text-4xl leading-relaxed italic text-white/90">
              "Your hair is your finest accessory. My goal is to nourish its natural texture, protect its health, and craft a shape that feels authentically you."
            </p>
          </div>
        </div>
      </section>

      {/* Find Us */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-accent mb-4">Find Us</h2>
            <h3 className="text-3xl md:text-4xl font-serif text-primary mb-4">Visit The Studio</h3>
            <div className="flex items-center justify-center gap-2 text-base font-light text-primary/70">
              <MapPin className="w-4 h-4 text-accent shrink-0" />
              <span>200A Carlton St, Toronto, ON M5A 2L1</span>
            </div>
          </div>
          <div className="shadow-xl overflow-hidden border border-border">
            <iframe
              title="Urban Hair Cabbagetown location map"
              src="https://www.google.com/maps?q=200A%20Carlton%20St%2C%20Toronto%2C%20ON%20M5A%202L1&output=embed"
              className="w-full h-[420px] border-0 block"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Featured In */}
      <section className="py-24 px-6 bg-secondary/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="font-sans font-semibold text-sm uppercase tracking-[0.2em] text-accent mb-12">Press & Recognition</h3>
          <div className="space-y-4 text-left">
            <a href="https://clevercanadian.ca/top-hair-salons-toronto" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-6 bg-background border border-border hover:border-accent hover:shadow-md transition-all duration-300">
              <span className="font-serif text-xl text-primary">Clever Canadian <span className="text-sm font-sans uppercase tracking-widest text-primary/50 ml-4 hidden sm:inline-block">Top Hair Salons Toronto</span></span>
              <ArrowRight className="w-5 h-5 text-accent transform group-hover:translate-x-2 transition-transform" />
            </a>
            <a href="https://www.thebesttoronto.com/best-hair-salons-toronto/" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-6 bg-background border border-border hover:border-accent hover:shadow-md transition-all duration-300">
              <span className="font-serif text-xl text-primary">The Best Toronto <span className="text-sm font-sans uppercase tracking-widest text-primary/50 ml-4 hidden sm:inline-block">Best Hair Salons</span></span>
              <ArrowRight className="w-5 h-5 text-accent transform group-hover:translate-x-2 transition-transform" />
            </a>
            <a href="https://www.thebesttoronto.com/top-hair-colorists-toronto/" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-6 bg-background border border-border hover:border-accent hover:shadow-md transition-all duration-300">
              <span className="font-serif text-xl text-primary">The Best Toronto <span className="text-sm font-sans uppercase tracking-widest text-primary/50 ml-4 hidden sm:inline-block">Top Hair Colorists</span></span>
              <ArrowRight className="w-5 h-5 text-accent transform group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
