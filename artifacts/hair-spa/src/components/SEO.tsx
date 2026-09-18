import { useEffect } from "react";

type BlogPostSchemaData = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
};

type SEOProps = {
  title: string;
  description: string;
  path?: string;
  blogPost?: BlogPostSchemaData;
};

const siteUrl = "https://urbanhair.ca";
const structuredDataScriptId = "seo-structured-data";

const absoluteUrl = (path: string) => {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return new URL(path, siteUrl).toString();
};

const publicationDate = (date: string) => {
  const [month, year] = date.split(" ");
  const monthNumber = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ].indexOf(month) + 1;

  if (!year || monthNumber === 0) {
    return date;
  }

  return `${year}-${String(monthNumber).padStart(2, "0")}-01`;
};

const localBusinessSchema = {
  "@type": ["HairSalon", "LocalBusiness"],
  "@id": `${siteUrl}/#business`,
  name: "Urban Hair Cabbagetown",
  description:
    "A private boutique hair-spa studio in Toronto offering personalised care for every hair texture.",
  url: siteUrl,
  image: absoluteUrl("/opengraph.jpg"),
  logo: absoluteUrl("/logo.jpg"),
  telephone: "+1-647-995-5467",
  email: "urbanhairto@gmail.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "200A Carlton St",
    addressLocality: "Toronto",
    addressRegion: "ON",
    postalCode: "M5A 2L1",
    addressCountry: "CA",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "11:00",
      closes: "15:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/urban_hair_cabbagetown_toronto/",
    "https://www.tiktok.com/@Urbanhair.ca",
  ],
};

export function SEO({ title, description, path = "/", blogPost }: SEOProps) {
  const canonicalUrl = `${siteUrl}${path === "/" ? "/" : path}`;

  useEffect(() => {
    document.title = title;

    const updateMeta = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    const updateProperty = (property: string, content: string) => {
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("property", property);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    updateMeta("description", description);
    updateProperty("og:title", title);
    updateProperty("og:description", description);
    updateProperty("og:url", canonicalUrl);
    updateMeta("twitter:title", title);
    updateMeta("twitter:description", description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const blogPostingSchema = blogPost
      ? {
          "@type": "BlogPosting",
          "@id": `${canonicalUrl}#article`,
          headline: blogPost.title,
          description: blogPost.excerpt,
          image: [absoluteUrl(blogPost.image)],
          datePublished: publicationDate(blogPost.date),
          articleSection: blogPost.category,
          inLanguage: "en-CA",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": canonicalUrl,
          },
          author: {
            "@type": "Organization",
            name: "Urban Hair Cabbagetown",
            url: siteUrl,
          },
          publisher: {
            "@type": "Organization",
            name: "Urban Hair Cabbagetown",
            url: siteUrl,
            logo: {
              "@type": "ImageObject",
              url: absoluteUrl("/logo.jpg"),
            },
          },
        }
      : null;

    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        localBusinessSchema,
        ...(blogPostingSchema ? [blogPostingSchema] : []),
      ],
    };

    let structuredDataScript = document.getElementById(structuredDataScriptId);
    if (!structuredDataScript) {
      structuredDataScript = document.createElement("script");
      structuredDataScript.id = structuredDataScriptId;
      structuredDataScript.setAttribute("type", "application/ld+json");
      document.head.appendChild(structuredDataScript);
    }
    structuredDataScript.textContent = JSON.stringify(structuredData);

    return () => {
      document.getElementById(structuredDataScriptId)?.remove();
    };
  }, [blogPost, canonicalUrl, description, title]);

  return null;
}