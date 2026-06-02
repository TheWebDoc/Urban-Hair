import { Phone, Mail } from "lucide-react";

export default function Booking() {
  return (
    <div className="flex flex-col w-full animate-in fade-in duration-700 bg-white">
      <section className="pt-24 pb-12 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">Book Your Appointment</h1>
        <p className="text-xl text-primary font-serif italic mb-6">Book online through our Vagaro booking system.</p>
        <p className="text-foreground/80 max-w-lg mx-auto font-light">
          If you can't find the time you want, please text 647-995-5467 with your request and we'll get back to you.
        </p>
      </section>

      <section className="py-12 px-6">
        <div className="container mx-auto max-w-4xl">
          
          <div className="border border-primary/40 bg-secondary/20 p-16 text-center flex flex-col items-center justify-center min-h-[400px]">
            <p className="text-lg text-foreground mb-4">
              Online booking coming soon — embed code will be added here.
            </p>
            <div className="w-16 h-px bg-primary/30 mt-6"></div>
          </div>

          <div className="mt-20 border-t border-border pt-12 flex flex-col md:flex-row justify-center gap-12 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="flex items-center gap-2 text-foreground font-medium mb-1">
                <Phone className="w-4 h-4 text-primary" /> Phone / Text
              </div>
              <p className="text-muted-foreground text-sm">Cell: 647-995-5467</p>
              <p className="text-muted-foreground text-sm">Work: 647-438-8115</p>
            </div>
            
            <div className="hidden md:block w-px bg-border"></div>

            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="flex items-center gap-2 text-foreground font-medium mb-1">
                <Mail className="w-4 h-4 text-primary" /> Email
              </div>
              <p className="text-muted-foreground text-sm">urbanhairto@gmail.com</p>
              <p className="text-muted-foreground text-sm">hairspa77@gmail.com</p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
