import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { blogPosts } from "@/data/blogPosts";

export default function Blog() {
  return (
    <div className="flex flex-col w-full bg-background animate-in fade-in duration-700 pt-20">
      <SEO
        title="Hair Care Journal | Urban Hair Cabbagetown"
        description="Hair care advice, colour guidance, treatment insights, and texture-led styling from Urban Hair Cabbagetown in Toronto."
        path="/blog"
      />
      <section className="pt-20 pb-16 px-6 text-center relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at center, #ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="relative z-10">
          <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-accent mb-4">The Journal</p>
          <h1 className="text-5xl md:text-6xl font-serif mb-6 text-white">Hair Care & Beauty Advice</h1>
          <div className="w-16 h-px bg-accent mx-auto" />
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="max-w-2xl mb-16">
            <p className="text-accent font-sans text-xs font-semibold uppercase tracking-[0.2em] mb-4">From the salon</p>
            <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">Thoughtful care for every texture.</h2>
            <p className="mt-6 text-primary/65 font-light leading-relaxed">
              Monthly notes from Urban Hair Cabbagetown on colour, treatments, styling, and caring for your hair at home.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.slug} className="group border border-border/70 bg-background hover:shadow-xl transition-shadow duration-500">
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={post.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-7">
                    <p className="text-accent text-xs font-semibold uppercase tracking-[0.18em] mb-4">{post.category}</p>
                    <h2 className="font-serif text-2xl text-primary leading-tight group-hover:text-accent transition-colors">{post.title}</h2>
                    <p className="mt-4 text-sm text-primary/65 font-light leading-relaxed">{post.excerpt}</p>
                    <div className="mt-6 pt-5 border-t border-border/70 flex items-center justify-between text-xs text-primary/50 uppercase tracking-wider">
                      <span className="inline-flex items-center gap-2"><CalendarDays className="w-3.5 h-3.5" />{post.date}</span>
                      <span className="inline-flex items-center gap-2"><Clock3 className="w-3.5 h-3.5" />{post.readTime}</span>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary uppercase tracking-wider">
                      Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}