export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://lakshyatravels.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Lakshya Travels";
export const DEFAULT_TITLE =
  "Lakshya Travels | Kerala Tour Packages & Luxury Coach Rentals in Thrissur";
export const DEFAULT_DESCRIPTION =
  "Lakshya Travels in Thrissur, Kerala offers curated Kerala & All-India tour packages, honeymoon and family holidays, and luxury AC coaches, tempo travellers, and Innova rentals.";

export const DEFAULT_OG_IMAGE = {
  url: "/hero.jpeg",
  width: 1600,
  height: 900,
  alt: "Lakshya Travels luxury tourist coaches and Kerala tour packages",
};

export const BASE_KEYWORDS = [
  "Lakshya Travels",
  "Lakshya Holidays",
  "Thrissur travel agency",
  "Kerala tour packages",
  "luxury AC coach rental Thrissur",
  "tourist bus booking Kerala",
  "tempo traveller rental Thrissur",
  "Innova car rental Thrissur",
  "Munnar tour packages",
  "Alleppey houseboat packages",
  "Kerala honeymoon packages",
  "Kerala family tour packages",
  "All India tour packages from Thrissur",
];

/**
 * Builds consistent Next.js Metadata for an App Router page, including
 * canonical URL, keywords, Open Graph, and Twitter Card tags.
 *
 * @param {object} options
 * @param {string | { absolute: string }} options.title
 * @param {string} options.description
 * @param {string} options.path - Route path starting with "/" (e.g. "/packages").
 * @param {string[]} [options.keywords=[]] - Route-specific SEO keywords.
 * @param {object} [options.image=DEFAULT_OG_IMAGE] - Open Graph image metadata.
 */
export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = DEFAULT_OG_IMAGE,
}) {
  const resolvedTitle = typeof title === "string" ? `${title} | ${SITE_NAME}` : title.absolute;
  const mergedKeywords = Array.from(new Set([...keywords, ...BASE_KEYWORDS]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [image.url],
    },
  };
}
