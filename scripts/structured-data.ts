/**
 * Search engines read these blocks to learn who wrote a page and when.
 * They are data, not code, so the content security policy needs no exception.
 * Only facts already visible on the page belong here.
 */
const SITE = "https://juribuora.com";

const person = {
  "@type": "Person",
  "@id": `${SITE}/#juri`,
  name: "Juri Buora",
  url: `${SITE}/about/`,
  description: "Learning cybersecurity, building with AI, and looking for a first job in IT.",
  knowsLanguage: ["it", "en"],
  sameAs: ["https://www.linkedin.com/in/juri-buora/", "https://github.com/JuriBuora"],
};

export type PageFacts = { routePath: string; url: string; title: string; description: string; published?: string };

export function structuredData({ routePath, url, title, description, published }: PageFacts): object | undefined {
  const context = { "@context": "https://schema.org" };
  if (routePath === "/") {
    return {
      ...context,
      "@graph": [
        { "@type": "WebSite", "@id": `${SITE}/#website`, name: "Juri Buora", url: `${SITE}/`, description, author: { "@id": person["@id"] } },
        person,
      ],
    };
  }
  if (routePath === "/about") return { ...context, "@type": "ProfilePage", url, name: title, mainEntity: person };
  if (published) {
    return {
      ...context,
      "@type": routePath.startsWith("/blog/") ? "BlogPosting" : "Article",
      headline: title,
      description,
      url,
      mainEntityOfPage: url,
      datePublished: published,
      image: `${SITE}/og-what-im-doing.png`,
      inLanguage: "en",
      author: { "@type": "Person", "@id": person["@id"], name: person.name, url: person.url },
    };
  }
  return undefined;
}

/** `<` is escaped so that no title can close the script tag early. */
export function structuredDataTag(data: object | undefined): string {
  return data ? `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>\n  ` : "";
}
