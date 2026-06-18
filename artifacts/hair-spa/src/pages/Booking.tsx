import { Phone, Mail, CalendarDays } from "lucide-react";

export default function Booking() {
  return (
    <div className="flex flex-col w-full bg-background animate-in fade-in duration-700 pt-20 min-h-screen">
      
      <section className="pt-20 pb-12 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-accent mb-4">Secure Your Spot</h2>
        <h1 className="text-4xl md:text-5xl font-serif mb-6 text-primary">Book Your Appointment</h1>
        <p className="text-lg text-primary/70 font-light leading-relaxed">
          Book online seamlessly through our Vagaro system. If you can't find a time that works for you, please text us and we will do our best to accommodate.
        </p>
      </section>

      <section className="py-12 px-6 flex-1">
        <div className="container mx-auto max-w-4xl">
          
          {/* Booking Widget Placeholder */}
          <div className="border border-border bg-white shadow-xl p-16 text-center flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            
            <CalendarDays className="w-12 h-12 text-primary/20 mb-6" strokeWidth={1} />
            <h3 className="font-serif text-2xl text-primary mb-4">Online Booking</h3>
            <p className="text-primary/60 font-light max-w-md mx-auto">
              Our embedded Vagaro booking system will appear here. For now, please contact us directly to schedule.
            </p>
            <div className="w-12 h-px bg-accent/50 mt-10"></div>
          </div>

          {/* Contact Fallback */}
          <div className="mt-20 flex flex-col md:flex-row justify-center gap-12 md:gap-24 text-center md:text-left bg-secondary/50 p-10 border border-border">
            <div className="flex flex-col items-center md:items-start gap-3">
              <div className="flex items-center gap-3 text-primary font-sans font-semibold uppercase tracking-widest text-xs mb-2">
                <Phone className="w-4 h-4 text-accent" /> Phone / Text
              </div>
              <p className="text-primary font-serif text-xl">Cell: 647-995-5467</p>
              <p className="text-primary/60 font-serif text-lg">Work: 647-438-8115</p>
            </div>
            
            <div className="hidden md:block w-px bg-border"></div>

            <div className="flex flex-col items-center md:items-start gap-3">
              <div className="flex items-center gap-3 text-primary font-sans font-semibold uppercase tracking-widest text-xs mb-2">
                <Mail className="w-4 h-4 text-accent" /> Email
              </div>
              <p className="text-primary font-serif text-xl">urbanhairto@gmail.com</p>
              <p className="text-primary/60 font-serif text-lg">hairspa77@gmail.com</p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
