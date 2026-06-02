import { Link } from "wouter";
import { useEffect } from "react";

export default function Services() {
  
  // Handle hash scrolling on load
  useEffect(() => {
    if (window.location.hash === '#spa') {
      setTimeout(() => {
        document.getElementById('spa')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, []);

  const hairServices = [
    { name: "Hair Service Consultation", duration: "15 min", price: "Complimentary" },
    { name: "Wash & Blow Dry", duration: "30 min", price: "from $50" },
    { name: "Dry Styling (No wash)", duration: "30 min", price: "from $40" },
    { name: "Up-do's & Pin-ups", duration: "1 hr", price: "from $55" },
    { name: "Women Haircut & Style", duration: "1 hr", price: "from $65" },
    { name: "Men's Haircut", duration: "30 min", price: "from $40" },
    { name: "Men's Color & Cut", duration: "1.5 hr", price: "from $110" },
    { name: "Kids Cut (3 to 12)", duration: "1 hr", price: "$35 – $55" },
    { name: "Root Touchup & Refresh Ends", duration: "1.5 hr", price: "from $85" },
    { name: "Balayage / Ombre", duration: "2.5 hr", price: "from $220" },
    { name: "Perm Curl", duration: "2 hr", price: "from $120" },
    { name: "Full Highlights", duration: "2.75 hr", price: "from $225" },
    { name: "Partial Highlights", duration: "1.5 hr", price: "from $185" },
    { name: "Color Correction", duration: "2 hr", price: "from $175" },
    { name: "Full Color (incl. blowout)", duration: "1.5 hr", price: "from $125" },
    { name: "Root Color / Toner", duration: "1 hr", price: "from $85" },
    { name: "Root Touchup Bleach & Toner", duration: "2 hr", price: "from $185" },
    { name: "Tape Extensions", duration: "2 hr", price: "from $150" },
    { name: "Hair Extension Removal", duration: "1.5 hr", price: "from $150" },
    { name: "Great Length Extensions", duration: "4 hr", price: "from $250" },
    { name: "Clip-In Extension Application", duration: "1 hr", price: "from $95" },
    { name: "Buzz Cut", duration: "30 min", price: "from $35" },
    { name: "Bang Creation", duration: "15 min", price: "$20" },
    { name: "Hair Candling", duration: "1 hr", price: "from $70" },
  ];

  return (
    <div className="flex flex-col w-full animate-in fade-in duration-700 bg-white">
      {/* Header */}
      <section className="pt-24 pb-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">Our Services</h1>
        <div className="w-12 h-0.5 bg-primary mx-auto"></div>
      </section>

      {/* Hair Services */}
      <section className="pb-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-serif mb-10 text-center uppercase tracking-wider text-muted-foreground">Hair Services</h2>
          
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-4">
            {hairServices.map((service, index) => (
              <div key={index} className="flex justify-between items-end py-3 border-b border-border/60">
                <div className="pr-4">
                  <h4 className="font-medium text-foreground">{service.name}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{service.duration}</p>
                </div>
                <div className="font-serif text-foreground whitespace-nowrap text-right">
                  {service.price}
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground italic mt-12 text-center">
            * Blowdry may be priced separately. Add a haircut to color services for $55.
          </p>
        </div>
      </section>

      <div className="w-full h-px bg-border max-w-4xl mx-auto"></div>

      {/* Spa Treatments */}
      <section id="spa" className="py-24 px-6 bg-secondary/30 scroll-mt-20">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-serif mb-12 uppercase tracking-wider text-muted-foreground">Spa Treatments</h2>
          
          <div className="bg-white border border-border p-12 max-w-2xl mx-auto">
            <p className="text-lg text-foreground/80 leading-relaxed font-light mb-6">
              Spa treatment menu and pricing coming soon.
            </p>
            <p className="text-foreground">
              Contact us for current availability and rates — call or text <strong className="font-medium">647-995-5467</strong>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-white text-center border-t border-border">
        <Link
          href="/booking"
          className="inline-block bg-primary text-primary-foreground px-10 py-5 rounded-none font-medium hover:bg-primary/90 transition-colors uppercase tracking-widest text-sm"
        >
          Book Your Appointment
        </Link>
      </section>
    </div>
  );
}
