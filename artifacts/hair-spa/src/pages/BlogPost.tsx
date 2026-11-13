import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import { Link, useRoute } from "wouter";
import { SEO } from "@/components/SEO";
import { blogPosts } from "@/data/blogPosts";

function renderInlineFormatting(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`${index}-${part}`} className="font-medium text-primary">{part.slice(2, -2)}</strong>;
    }

    return part;
  });
}

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const post = blogPosts.find((item) => item.slug === params?.slug);

  if (!post) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center pt-20">
        <h1 className="font-serif text-4xl text-primary mb-4">Article not found</h1>
        <p className="text-primary/60 font-light mb-8">This journal entry may have moved.</p>
        <Link href="/blog" className="text-accent uppercase tracking-widest text-sm font-semibold">Back to the journal</Link>
      </div>
    );
  }

  return (
    <article className="flex flex-col w-full bg-background animate-in fade-in duration-700 pt-20">
      <SEO
        title={`${post.title} | Urban Hair Cabbagetown`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        blogPost={post}
      />
      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-6xl px-6 md:px-12 py-20 md:py-28 grid lg:grid-cols-[1fr_0.9fr] gap-12 items-center">
          <div>
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-accent text-xs uppercase tracking-[0.18em] mb-10 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to journal
            </Link>
            <p className="text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-5">{post.category}</p>
            <h1 className="text-5xl md:text-6xl font-serif text-white leading-tight">{post.title}</h1>
            <div className="mt-8 flex flex-wrap gap-5 text-xs uppercase tracking-wider text-primary-foreground/65">
              <span className="inline-flex items-center gap-2"><CalendarDays className="w-4 h-4 text-accent" />{post.date}</span>
              <span className="inline-flex items-center gap-2"><Clock3 className="w-4 h-4 text-accent" />{post.readTime}</span>
            </div>
          </div>
          <img src={post.image} alt="" className="w-full aspect-[4/3] object-cover shadow-2xl" />
        </div>
      </section>

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-xl md:text-2xl font-serif italic text-primary leading-relaxed mb-12">{post.excerpt}</p>
          <div className="space-y-10 text-primary/75 font-light leading-relaxed">
            {post.sections
              ? post.sections.map((section, index) => (
                <section key={`${section.heading}-${index}`}>
                  {section.heading && <h2 className="font-serif text-3xl text-primary mb-5">{section.heading}</h2>}
                  {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mb-5 last:mb-0">{renderInlineFormatting(paragraph)}</p>)}
                  {section.bullets && (
                    <ul className="list-disc pl-6 space-y-3 mt-5">
                      {section.bullets.map((bullet) => <li key={bullet}>{renderInlineFormatting(bullet)}</li>)}
                    </ul>
                  )}
                  {section.numberedList && (
                    <ol className="list-decimal pl-6 space-y-3 mt-5">
                      {section.numberedList.map((item) => <li key={item}>{renderInlineFormatting(item)}</li>)}
                    </ol>
                  )}
                </section>
              ))
              : post.content.map((paragraph) => <p key={paragraph}>{renderInlineFormatting(paragraph)}</p>)}
          </div>
          <div className="mt-16 pt-8 border-t border-border">
            <p className="font-serif text-2xl text-primary mb-4">Ready for personalised advice?</p>
            <Link href="/booking" className="inline-block bg-primary text-primary-foreground px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-accent transition-colors">
              Book a consultation
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}