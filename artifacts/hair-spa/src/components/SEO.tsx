import { useEffect } from "react";

type SEOProps = {
  title: string;
  description: string;
  path?: string;
};

const siteUrl = "https://urbanhair.ca";

export function SEO({ title, description, path = "/" }: SEOProps) {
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
  }, [canonicalUrl, description, title]);

  return null;
}