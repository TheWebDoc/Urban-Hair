import { Link } from "wouter";
import { Instagram, MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="flex flex-col w-full animate-in fade-in duration-700 bg-white">
      <section className="pt-24 pb-16 px-6 text-center border-b border-border">
        <h1 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">Contact & Hours</h1>
        <div className="w-12 h-0.5 bg-primary mx-auto"></div>
      </section>

      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl grid md:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div>
            <h2 className="text-2xl font-serif mb-10 text-foreground uppercase tracking-wider">Get in Touch</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-medium text-foreground mb-2">Address</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    200A Carlton St<br />
                    Toronto ON M5A 2L1
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-medium text-foreground mb-2">Phone</h3>
                  <p className="text-muted-foreground mb-1">
                    Cell: 647-995-5467 <span className="inline-block ml-2 text-xs bg-secondary px-2 py-0.5 text-foreground font-medium rounded-sm">Preferred for bookings</span>
                  </p>
                  <p className="text-muted-foreground">Work: 647-438-8115</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-medium text-foreground mb-2">Email</h3>
                  <p className="text-muted-foreground mb-1">urbanhairto@gmail.com</p>
                  <p className="text-muted-foreground">hairspa77@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Instagram className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-medium text-foreground mb-2">Instagram</h3>
                  <a href="https://www.instagram.com/urban_hair_cabbagetown_toronto/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    @urban_hair_cabbagetown_toronto
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 border border-border bg-secondary/30">
              <p className="text-sm font-medium leading-relaxed">
                For bookings, please <Link href="/booking" className="text-primary hover:underline">book online</Link> or text 647-995-5467 with your request.
              </p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h2 className="text-2xl font-serif mb-10 text-foreground uppercase tracking-wider">Studio Hours</h2>
            
            <div className="bg-secondary/20 border border-border p-8">
              <div className="space-y-4">
                {[
                  { day: "Monday", hours: "Closed" },
                  { day: "Tuesday", hours: "10:00 AM – 6:00 PM" },
                  { day: "Wednesday", hours: "By Appointment Only" },
                  { day: "Thursday", hours: "10:00 AM – 6:00 PM" },
                  { day: "Friday", hours: "10:00 AM – 6:00 PM" },
                  { day: "Saturday", hours: "10:00 AM – 6:00 PM" },
                  { day: "Sunday", hours: "11:00 AM – 3:00 PM" },
                ].map((schedule, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-border/60 last:border-0 last:pb-0">
                    <span className="font-medium text-foreground">{schedule.day}</span>
                    <span className="text-muted-foreground text-sm font-serif">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <Link
                href="/booking"
                className="block w-full text-center bg-primary text-primary-foreground px-8 py-4 rounded-none font-medium hover:bg-primary/90 transition-colors uppercase tracking-widest text-sm"
              >
                Book Online
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
