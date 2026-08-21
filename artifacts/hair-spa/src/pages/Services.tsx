import { Link } from "wouter";
import { useEffect } from "react";

export default function Services() {
  
  useEffect(() => {
    if (window.location.hash === '#spa') {
      setTimeout(() => {
        document.getElementById('spa')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, []);

  const serviceCategories = [
    {
      category: "Styling",
      items: [
        { name: "Hair Service Consultation", duration: "15 min", price: "Complimentary" },
        { name: "Wash & Blow Dry / Curls", duration: "30 min", price: "$45+" },
        { name: "Dry Styling (No wash)", duration: "30 min", price: "from $40" },
        { name: "Up-do's & Bridal Style", duration: "1 hr", price: "from $55" },
        { name: "Braids", duration: "", price: "Inquire" },
      ],
    },
    {
      category: "Haircuts",
      items: [
        { name: "Women Haircut & Style", duration: "1 hr", price: "from $65" },
        { name: "Men's Haircut", duration: "30 min", price: "from $40" },
        { name: "Kids Cut (3 to 12)", duration: "1 hr", price: "$35 – $55" },
        { name: "Buzz Cut", duration: "30 min", price: "from $35" },
        { name: "Bang Creation", duration: "15 min", price: "$20" },
        { name: "Hair Candling", duration: "1 hr", price: "from $70" },
      ],
    },
    {
      category: "Colours",
      items: [
        { name: "Men's Color & Cut", duration: "1.5 hr", price: "from $110" },
        { name: "Root Touchup & Refresh Ends", duration: "1.5 hr", price: "from $85" },
        { name: "Root Color / Toner", duration: "1 hr", price: "from $85" },
        { name: "Full Color (incl. blowout)", duration: "1.5 hr", price: "from $125" },
        { name: "Partial Highlights", duration: "1.5 hr", price: "from $185" },
        { name: "Full Highlights", duration: "2.75 hr", price: "from $225" },
        { name: "Balayage / Ombre", duration: "2.5 hr", price: "from $220" },
        { name: "Root Touchup Bleach & Toner", duration: "2 hr", price: "from $185" },
        { name: "Color Correction", duration: "2 hr", price: "from $175" },
      ],
    },
    {
      category: "Treatments",
      items: [
        { name: "Scalp Treatment", duration: "", price: "Inquire" },
        { name: "Scalp & Hair Treatment", duration: "", price: "Inquire" },
        { name: "Protein & Collagen Hair Treatment", duration: "", price: "Inquire" },
        { name: "Botox Hair Treatment", duration: "", price: "Inquire" },
        { name: "Nanoplastia", duration: "", price: "Inquire" },
        { name: "Keratin", duration: "", price: "Inquire" },
        { name: "Hair Relaxer", duration: "", price: "Inquire" },
        { name: "Hair Texturizer", duration: "", price: "Inquire" },
        { name: "Hair Perms", duration: "2 hr", price: "from $120" },
      ],
    },
    {
      category: "Extensions",
      items: [
        { name: "Clip-In Extension Application", duration: "1 hr", price: "from $95" },
        { name: "Tape Extensions", duration: "2 hr", price: "from $150" },
        { name: "Great Length Extensions", duration: "4 hr", price: "from $250" },
        { name: "Hair Extension Removal", duration: "1.5 hr", price: "from $150" },
      ],
    },
    {
      category: "Curly Hair",
      items: [
        { name: "Soak & Press", duration: "", price: "Inquire" },
        { name: "Curly Hair Cut", duration: "", price: "Inquire" },
      ],
    },
  ];

  return (
    <div className="flex flex-col w-full bg-background animate-in fade-in duration-700 pt-20">
      {/* Header */}
      <section className="pt-20 pb-16 px-6 text-center relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="relative z-10">
          <h2 className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-accent mb-4">Curated Offerings</h2>
          <h1 className="text-5xl md:text-6xl font-serif mb-6 text-white">Toronto Hair Salon Services</h1>
          <div className="w-16 h-px bg-accent mx-auto"></div>
        </div>
      </section>

      {/* Hair Services */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl relative">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-primary">Hair Services & Artistry</h2>
            <p className="text-primary/60 font-light mt-4 max-w-lg mx-auto">
              Using exclusively vegan, organic-based color lines to preserve the integrity and health of your hair.
            </p>
          </div>
          
          <div className="space-y-16">
            {serviceCategories.map((group) => (
              <div key={group.category}>
                <div className="flex items-center gap-5 mb-8">
                  <h3 className="font-serif text-2xl md:text-3xl text-primary whitespace-nowrap">{group.category}</h3>
                  <div className="flex-1 h-px bg-border/70"></div>
                </div>
                <div className="grid md:grid-cols-2 gap-x-16 gap-y-8">
                  {group.items.map((service) => (
                    <Link
                      key={service.name}
                      href={`/booking?service=${encodeURIComponent(service.name)}`}
                      className="flex justify-between items-baseline py-2 group cursor-pointer"
                      title={`Book ${service.name}`}
                    >
                      <div className="flex-1 pr-4 relative">
                        <div className="flex flex-col">
                          <h4 className="font-serif text-lg text-primary leading-tight group-hover:text-accent transition-colors">{service.name}</h4>
                          {service.duration && (
                            <p className="text-xs text-primary/50 uppercase tracking-widest mt-1 font-sans">{service.duration}</p>
                          )}
                        </div>
                        <div className="hidden sm:block absolute bottom-1 right-2 left-auto w-full border-b border-dotted border-border/60 -z-10"></div>
                      </div>
                      <div className="font-sans font-medium text-primary whitespace-nowrap text-right shrink-0 group-hover:text-accent transition-colors">
                        {service.price}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-primary/50 font-light mt-10 italic">
            Select any service above to start your booking.
          </p>

          <div className="mt-16 bg-secondary/50 p-6 rounded-sm border border-border/50">
            <p className="text-sm text-primary/70 italic text-center font-light">
              * Blowdry may be priced separately. Add a haircut to color services for $55.
            </p>
          </div>
        </div>
      </section>

      {/* Spa Treatments */}
      <section id="spa" className="py-24 px-6 bg-primary text-primary-foreground relative scroll-mt-16">
        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <h2 className="text-3xl font-serif mb-8 text-white">Spa Treatments</h2>
          
          <div className="bg-background/5 border border-white/10 p-12 md:p-16 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-accent"></div>
            <p className="text-xl text-primary-foreground/90 leading-relaxed font-light mb-8 font-serif italic">
              "True beauty stems from the health of the scalp and the integrity of the hair."
            </p>
            <p className="text-primary-foreground/80 font-light mb-6">
              Our restorative spa treatment menu and pricing is coming soon. We are carefully curating organic, deeply nourishing therapies — for your hair and beyond — designed for ultimate health, renewal, and relaxation.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {["Hair Botox", "Nanoplastia", "Keratin", "Collagen", "Scalp Therapy", "Deep Conditioning"].map((t) => (
                <span
                  key={t}
                  className="text-xs uppercase tracking-[0.15em] font-medium text-primary-foreground/90 border border-white/20 rounded-full px-4 py-1.5"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="text-white text-lg font-serif">
              Contact us for current availability and rates:<br />
              <span className="text-accent tracking-widest mt-2 block font-sans text-sm font-semibold uppercase">Text 647-995-5467</span>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-background text-center flex flex-col items-center">
        <h3 className="font-serif text-3xl text-primary mb-8">Ready for a transformation?</h3>
        <Link
          href="/booking"
          className="inline-block bg-primary text-primary-foreground px-12 py-5 font-semibold hover:bg-accent hover:text-white transition-all duration-300 uppercase tracking-[0.2em] text-sm shadow-xl hover:shadow-2xl"
        >
          Book Your Appointment
        </Link>
      </section>
    </div>
  );
}
