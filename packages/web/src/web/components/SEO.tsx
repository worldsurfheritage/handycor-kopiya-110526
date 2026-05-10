import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  schema?: object;
}

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Handycor",
  "description": "Handmade coastal decor for hotels, resorts and vacation rentals. Decorative surfboards, ocean animal lighting and surfboard shower panels — handcrafted in Ukraine, shipped worldwide.",
  "url": "https://probing-salute424.runable.site",
  "logo": "https://probing-salute424.runable.site/handycor-logo.jpg",
  "image": "https://probing-salute424.runable.site/og-image.png",
  "email": "info@handycor.store",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "UA"
  },
  "areaServed": "Worldwide",
  "priceRange": "$$",
  "sameAs": [
    "https://www.etsy.com/shop/Handycor"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Handycor Collections",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "The Dusty Quiver — Decorative Surfboards",
          "url": "https://worldsurfheritage.com"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Ocean Lights — Ocean Animal Lighting",
          "url": "https://probing-salute424.runable.site/ocean-lighting"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Surf Life — Surfboard Shower Panels",
          "url": "https://probing-salute424.runable.site/shower-panels"
        }
      }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "900",
    "bestRating": "5"
  }
};

export default function SEO({ title, description, canonical, ogImage, schema }: SEOProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", "website", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonical);
    }

    if (ogImage) {
      setMeta("og:image", ogImage, true);
      setMeta("twitter:image", ogImage);
    }

    // Inject LocalBusiness schema on every page
    const schemaData = schema || LOCAL_BUSINESS_SCHEMA;
    const schemaId = "schema-org-json-ld";
    let schemaEl = document.getElementById(schemaId);
    if (!schemaEl) {
      schemaEl = document.createElement("script");
      schemaEl.setAttribute("type", "application/ld+json");
      schemaEl.id = schemaId;
      document.head.appendChild(schemaEl);
    }
    schemaEl.textContent = JSON.stringify(schemaData);

  }, [title, description, canonical, ogImage, schema]);

  return null;
}
