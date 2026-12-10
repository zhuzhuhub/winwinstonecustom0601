const SITE_URL = "https://www.winwinstonecustom.com";
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

function toISOString(value) {
  if (!value) return undefined;

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) return undefined;

  return date.toISOString();
}

export function buildBlogPostingSchema({
  title,
  description,
  image,
  url,
  publishDate,
  updatedDate,
  authorName = "WIN WIN STONE Editorial Team",
  publisherName = "WIN WIN STONE",
  category,
  keywords = [],
}) {
  const datePublished = toISOString(publishDate);
  const dateModified = toISOString(updatedDate) ?? datePublished;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    image: image ? [image] : undefined,
    datePublished,
    dateModified,
    author: {
      "@type": "Organization",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: publisherName,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: category || undefined,
    keywords: keywords.length ? keywords.join(", ") : undefined,
    url,
  };
}

export function buildFAQSchema(faqItems = []) {
  if (!faqItems.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildCollectionSchema({ name, description, url }) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url,
  };
}

export function buildItemListSchema({
  category = "blog",
  items = [],
  baseUrl = "",
}) {
  const cleanBaseUrl = String(baseUrl).replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: category,
    itemListElement: items.map((item, index) => {
      const slug = item?.id ?? "";
      const title = item?.data?.title ?? "";
      const featuredImage = item?.data?.featuredImage;

      let imageUrl;

      if (featuredImage) {
        imageUrl = /^https?:\/\//.test(featuredImage)
          ? featuredImage
          : `${cleanBaseUrl}${featuredImage.startsWith("/") ? "" : "/"}${featuredImage}`;
      }

      return {
        "@type": "ListItem",
        position: index + 1,
        url: `${cleanBaseUrl}/blog/${slug}/`,
        name: title,
        image: imageUrl,
      };
    }),
  };
}
