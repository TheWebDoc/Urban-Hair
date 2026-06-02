import toolsImg from "@/assets/images/tools.png";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col w-full animate-in fade-in duration-700 bg-white">
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-16 items-start">
          
          <div className="order-2 lg:order-1 relative aspect-[4/5] w-full">
            <img 
              src={toolsImg} 
              alt="Styling tools" 
              className="w-full h-full object-cover grayscale-[10%]"
            />
          </div>

          <div className="order-1 lg:order-2 lg:pt-10">
            <h1 className="text-4xl md:text-5xl font-serif mb-4 text-foreground">Urban Hair Cabbagetown</h1>
            <p className="text-xl text-primary font-serif italic mb-10">House of All Textures</p>
            
            <div className="space-y-8 text-foreground/80 font-light leading-relaxed text-lg">
              <p>
                Welcome to Urban Hair Cabbagetown — a private boutique studio nestled in the heart of Toronto's historic Cabbagetown neighbourhood. I specialize in all hair textures, with a particular passion for curly hair. Every client is treated to personalized, one-on-one attention in a relaxed, intimate setting.
              </p>

              <div className="p-6 border-l-2 border-primary bg-secondary/30 my-8 text-base">
                <strong className="block text-foreground mb-2 font-medium">Private Room Available</strong>
                We proudly offer a private room for women with Hijabs, ensuring a comfortable and respectful experience for all of our clients.
              </div>

              <p>
                We use an exclusively vegan colour line — a healthy, cruelty-free choice for your hair and the planet.
              </p>
            </div>

            <div className="mt-16 pt-12 border-t border-border">
              <h3 className="font-serif text-2xl mb-8">As Featured In</h3>
              <div className="space-y-4">
                <a href="https://clevercanadian.ca/top-hair-salons-toronto" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-4 border border-border hover:border-primary transition-colors">
                  <span className="font-medium text-sm uppercase tracking-wide">Clever Canadian — Top Hair Salons Toronto</span>
                  <ArrowRight className="w-4 h-4 text-primary transform group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="https://www.thebesttoronto.com/best-hair-salons-toronto/" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-4 border border-border hover:border-primary transition-colors">
                  <span className="font-medium text-sm uppercase tracking-wide">The Best Toronto — Best Hair Salons</span>
                  <ArrowRight className="w-4 h-4 text-primary transform group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="https://www.thebesttoronto.com/top-hair-colorists-toronto/" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-4 border border-border hover:border-primary transition-colors">
                  <span className="font-medium text-sm uppercase tracking-wide">The Best Toronto — Top Hair Colorists</span>
                  <ArrowRight className="w-4 h-4 text-primary transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
