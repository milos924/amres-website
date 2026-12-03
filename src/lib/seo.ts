/** Builds a page's title, description and social tags in one place. */
export function pageMeta(title: string, description: string, type: "website" | "article" = "website") {
  const full = `${title} | АМРЕС`;
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: full },
    { name: "twitter:description", content: description },
  ];
}
