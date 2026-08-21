import { Link } from "wouter";
import { Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="flex flex-col w-full bg-background animate-in fade-in duration-700 pt-20">
      
      {/* Header */}
      <section className="pt-20 pb-16 px-6 text-center bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="relative z-10">
          <h2 className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-accent mb-4">Visit The Studio</h2>
          <h1 className="text-4xl md:text-5xl font-serif mb-6 text-white">Contact Urban Hair Cabbagetown</h1>
          <div className="w-16 h-px bg-accent mx-auto"></div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl grid md:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Details */}
          <div>
            <h2 className="text-3xl font-serif mb-10 text-primary">Get in Touch</h2>
            
            <div className="space-y-10">
              <div className="flex gap-6 group">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div className="pt-2">
                  <h3 className="font-sans font-semibold uppercase tracking-widest text-xs text-primary/50 mb-2">Location</h3>
                  <p className="text-primary text-lg font-light leading-relaxed">
                    200A Carlton St<br />
                    Toronto, ON M5A 2L1
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div className="pt-2">
                  <h3 className="font-sans font-semibold uppercase tracking-widest text-xs text-primary/50 mb-2">Phone / Text</h3>
                  <p className="text-primary text-lg font-light mb-1">
                    Cell: 647-995-5467
                  </p>
                  <span className="inline-block mb-3 text-xs bg-accent/10 text-accent px-3 py-1 font-semibold uppercase tracking-wider">Preferred for bookings</span>
                  <p className="text-primary text-lg font-light">Work: 647-438-8115</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div className="pt-2">
                  <h3 className="font-sans font-semibold uppercase tracking-widest text-xs text-primary/50 mb-2">Email</h3>
                  <p className="text-primary text-lg font-light mb-1">urbanhairto@gmail.com</p>
                  <p className="text-primary text-lg font-light">hairspa77@gmail.com</p>
                </div>
              </div>

            </div>

            <div className="mt-12 pt-10 border-t border-border">
              <h3 className="font-sans font-semibold uppercase tracking-widest text-xs text-primary/50 mb-5">Follow Us</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href="https://www.instagram.com/urban_hair_cabbagetown_toronto/"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="contact-instagram"
                  className="group flex items-center gap-4 p-4 bg-secondary/50 border border-border hover:border-accent hover:bg-accent/5 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <Instagram className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-sans font-semibold text-sm text-primary">Instagram</p>
                    <p className="text-sm font-light text-primary/60 truncate group-hover:text-accent transition-colors">@urban_hair_cabbagetown_toronto</p>
                  </div>
                </a>
                <a
                  href="https://www.tiktok.com/@Urbanhair.ca"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="contact-tiktok"
                  className="group flex items-center gap-4 p-4 bg-secondary/50 border border-border hover:border-accent hover:bg-accent/5 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <svg className="w-5 h-5 text-accent group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M16.5 3c.3 2.2 1.6 3.9 3.8 4.2v2.6c-1.3.1-2.6-.2-3.8-.9v5.9c0 3.3-2.5 5.7-5.6 5.7C7.7 20.5 5.4 18 5.6 14.9c.2-2.7 2.4-4.7 5.1-4.6.4 0 .8.1 1.2.2v2.7c-.4-.1-.7-.2-1.1-.2-1.4-.1-2.6 1-2.6 2.4 0 1.4 1.1 2.5 2.5 2.5 1.5 0 2.6-1.2 2.6-2.7V3h3.2z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="font-sans font-semibold text-sm text-primary">TikTok</p>
                    <p className="text-sm font-light text-primary/60 truncate group-hover:text-accent transition-colors">@Urbanhair.ca</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Hours & Map Area */}
          <div>
            <div className="bg-secondary/40 p-10 md:p-12 border border-border relative">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>
              
              <div className="flex items-center gap-3 mb-8">
                <Clock className="w-6 h-6 text-accent" />
                <h2 className="text-3xl font-serif text-primary">Studio Hours</h2>
              </div>
              
              <div className="space-y-4">
                {[
                  { day: "Monday", hours: "Closed", highlight: false },
                  { day: "Tuesday", hours: "10:00 AM – 6:00 PM", highlight: false },
                  { day: "Wednesday", hours: "By Appointment Only", highlight: true },
                  { day: "Thursday", hours: "10:00 AM – 6:00 PM", highlight: false },
                  { day: "Friday", hours: "10:00 AM – 6:00 PM", highlight: false },
                  { day: "Saturday", hours: "10:00 AM – 6:00 PM", highlight: false },
                  { day: "Sunday", hours: "11:00 AM – 3:00 PM", highlight: false },
                ].map((schedule, i) => (
                  <div key={i} className="flex justify-between items-baseline py-3 border-b border-border/60 last:border-0 last:pb-0">
                    <span className="font-sans font-medium text-primary uppercase text-sm tracking-wider">{schedule.day}</span>
                    <span className={`font-serif text-lg text-right ${schedule.highlight ? 'text-accent italic' : 'text-primary/70'}`}>
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 pt-8 border-t border-border">
                <Link
                  href="/booking"
                  className="block w-full text-center bg-primary text-primary-foreground px-8 py-4 rounded-none font-semibold hover:bg-accent hover:text-white transition-colors uppercase tracking-[0.2em] text-sm shadow-md"
                >
                  Book Appointment
                </Link>
                <p className="text-center text-xs text-primary/50 mt-4 uppercase tracking-wider">or text 647-995-5467</p>
              </div>
            </div>

            <div className="mt-8 shadow-md overflow-hidden border border-border">
              <iframe
                title="Urban Hair Cabbagetown location map"
                src="https://www.google.com/maps?q=200A%20Carlton%20St%2C%20Toronto%2C%20ON%20M5A%202L1&output=embed"
                className="w-full h-72 border-0 block"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
