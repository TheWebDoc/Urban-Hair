import { Phone, Mail, CalendarDays, MessageSquare } from "lucide-react";
import { useSearch } from "wouter";

export default function Booking() {
  const search = useSearch();
  const selectedService = new URLSearchParams(search).get("service");
  const smsBody = selectedService
    ? `Hi! I'd like to book: ${selectedService}. My preferred dates/times are:`
    : `Hi! I'd like to book an appointment. My preferred dates/times are:`;
  const smsHref = `sms:+16479955467?body=${encodeURIComponent(smsBody)}`;

  return (
    <div className="flex flex-col w-full bg-background animate-in fade-in duration-700 pt-20 min-h-screen">
      
      <section className="pt-20 pb-12 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-accent mb-4">Secure Your Spot</h2>
        <h1 className="text-4xl md:text-5xl font-serif mb-6 text-primary">Book a Hair Appointment in Toronto</h1>
        <p className="text-lg text-primary/70 font-light leading-relaxed">
          Pick a day below to see the open times, then book your spot in seconds — your appointment lands straight in our calendar and you'll get an email confirmation.
        </p>
      </section>

      <section className="py-12 px-6 flex-1">
        <div className="container mx-auto max-w-4xl">

          {selectedService && (
            <div className="mb-10 bg-primary text-primary-foreground p-6 md:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-accent"></div>
              <div className="pl-2">
                <p className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-accent mb-1">You're Booking</p>
                <p className="font-serif text-2xl text-white">{selectedService}</p>
              </div>
              <a
                href={smsHref}
                className="inline-flex items-center justify-center gap-2 bg-accent text-white px-7 py-3.5 font-semibold hover:bg-white hover:text-primary transition-colors uppercase tracking-[0.15em] text-sm whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4" /> Text to Confirm
              </a>
            </div>
          )}

          {/* Live Booking Widget */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <CalendarDays className="w-6 h-6 text-accent" strokeWidth={1.5} />
            <h3 className="font-serif text-2xl text-primary">Choose Your Time</h3>
          </div>
          <div className="border border-border bg-white shadow-xl overflow-hidden">
            <iframe
              title="Book an appointment at Urban Hair Cabbagetown"
              src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0bT10ewg6AFAsb8yV3WdNc-0T-5aX0WF3s_iAzBdTTB_pZw6wJLsf1GvLqqARyfTbbRDfE9nvw?gv=true"
              className="w-full h-[700px] md:h-[800px] border-0 block"
              loading="lazy"
            />
          </div>
          <p className="text-center text-sm text-primary/50 font-light mt-4">
            Pick a day, choose an open time, and confirm — that's it. Booking for a specific service? Mention it in the notes, or text <span className="text-primary/70">647-995-5467</span>.
          </p>
          <p className="text-center text-sm text-primary/50 font-light mt-2">
            Calendar not loading?{" "}
            <a
              href="https://calendar.app.google/3BhvUFNsEoE1p6N5A"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent font-medium underline underline-offset-4 hover:text-primary transition-colors"
            >
              Open the booking page in a new tab
            </a>
            .
          </p>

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
