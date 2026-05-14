import { Link } from "wouter";
import { useFadeIn } from "../hooks/useFadeIn";
import { CheckCircle2, ArrowRight } from "lucide-react";
import SEO from "../components/SEO";

function FadeSection({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="fade-in" style={style}>
      <div className="section">{children}</div>
    </div>
  );
}

const gallery = [
  { src: "/products/p7.jpg", label: "Surfboard Panel — Outdoor Installation" },
  { src: "/products/p18.jpg", label: "Shower Panel — Beach House" },
  { src: "/products/custom1.jpg", label: "Tropical Outdoor Shower Panel" },
  { src: "/products/custom3.jpg", label: "Coastal Shower Panel" },
  { src: "/products/custom4.jpg", label: "Shower Panel — Garden Setting" },
  { src: "/products/custom5.jpg", label: "Shower Panel — Outdoor Installation" },
];

export default function ShowerPanelsPage() {
  return (
    <div>
      <SEO
        title="Surf Life — Surfboard Shower Panels for Coastal Properties | Handycor"
        description="Custom wall-mounted surfboard shower panels for outdoor showers, pool areas, beach houses and boutique hotels. Handmade, international shipping."
        canonical="https://handycor.com/shower-panels"
        ogImage="https://handycor.com/products/p18.jpg"
        schema={{
          "@context": "https://schema.org",
          "@type": "Product",
          "name": "Surf Life — Surfboard Shower Panels Collection",
          "description": "Custom wall-mounted surfboard shower panels for outdoor showers, pool areas, beach houses and boutique hotels. Handpainted, weatherproof, made to measure.",
          "image": "https://handycor.com/products/p18.jpg",
          "brand": { "@type": "Brand", "name": "Handycor" },
          "url": "https://handycor.com/shower-panels",
          "offers": {
            "@type": "Offer",
            "availability": "https://schema.org/InStock",
            "priceCurrency": "USD",
            "seller": { "@type": "Organization", "name": "Handycor" },
            "hasMerchantReturnPolicy": {
              "@type": "MerchantReturnPolicy",
              "applicableCountry": "US",
              "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
              "merchantReturnDays": 30,
              "returnMethod": "https://schema.org/ReturnByMail",
              "returnFees": "https://schema.org/FreeReturn"
            },
            "shippingDetails": {
              "@type": "OfferShippingDetails",
              "shippingRate": {
                "@type": "MonetaryAmount",
                "value": "0",
                "currency": "USD"
              },
              "shippingDestination": {
                "@type": "DefinedRegion",
                "addressCountry": "US"
              },
              "deliveryTime": {
                "@type": "ShippingDeliveryTime",
                "handlingTime": {
                  "@type": "QuantitativeValue",
                  "minValue": 14,
                  "maxValue": 30,
                  "unitCode": "DAY"
                }
              }
            }
          },
          "review": {
            "@type": "Review",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5",
              "bestRating": "5"
            },
            "author": {
              "@type": "Person",
              "name": "Verified Customer"
            }
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "reviewCount": "900",
            "bestRating": "5"
          }
        }}
      />
      {/* Hero */}
      <div
        style={{
          backgroundColor: "#FAF7F1",
          paddingTop: 120,
          paddingBottom: 80,
          paddingLeft: 24,
          paddingRight: 24,
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="feature-grid">
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B8754D", marginBottom: 16 }}>
                Surf Life · Collection 03
              </div>
              <h1
                className="font-display"
                style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 500, color: "#1F1F1F", marginBottom: 20, lineHeight: 1.15 }}
              >
                Outdoor showers & coastal lifestyle
              </h1>
              <p style={{ fontSize: 18, color: "#6D6A64", lineHeight: 1.7, marginBottom: 36 }}>
                Custom surfboard-shaped shower panels for outdoor showers, poolside areas, beach houses, vacation rentals and boutique hotels.
              </p>
              <Link href="/contact?interest=shower-panels">
                <span className="btn-primary" style={{ fontSize: 16 }}>Request Shower Panel Proposal</span>
              </Link>
            </div>
            <div>
              <img
                src="/products/p19.jpg"
                alt="Surfboard Shower Panel"
                style={{ width: "100%", height: 460, objectFit: "cover", borderRadius: 16 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <FadeSection style={{ backgroundColor: "#FFFFFF" }}>
        <h2 className="font-display" style={{ fontSize: 36, fontWeight: 500, color: "#1F1F1F", marginBottom: 36, textAlign: "center" }}>
          Gallery
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {gallery.map((g) => (
            <div key={g.label} style={{ borderRadius: 12, overflow: "hidden", height: 260 }}>
              <img src={g.src} alt={g.label} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s", cursor: "pointer" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          ))}
        </div>
      </FadeSection>

      {/* Where it works */}
      <FadeSection style={{ backgroundColor: "#FAF7F1" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }} className="feature-grid">
          <div>
            <h2 className="font-display" style={{ fontSize: 36, fontWeight: 500, color: "#1F1F1F", marginBottom: 20 }}>
              Where it works
            </h2>
            <p style={{ fontSize: 16, color: "#6D6A64", lineHeight: 1.8, marginBottom: 24 }}>
              Surfboard shower panels are designed for any coastal property that wants to create a strong visual identity around its outdoor shower area.
            </p>
            {[
              "Boutique hotels and beach resorts",
              "Airbnb and vacation rental properties",
              "Outdoor shower zones and pool areas",
              "Beach houses and coastal villas",
              "Surf camps and surf schools",
              "Coastal restaurants with outdoor spaces",
            ].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, fontSize: 15, color: "#1F1F1F" }}>
                <CheckCircle2 size={16} style={{ color: "#B8754D", flexShrink: 0 }} />
                {item}
              </div>
            ))}
          </div>
          <div>
            <img
              src="/products/p7.jpg"
              alt="Where it works"
              style={{ width: "100%", height: 380, objectFit: "cover", borderRadius: 16 }}
            />
          </div>
        </div>
      </FadeSection>

      {/* Customization */}
      <FadeSection style={{ backgroundColor: "#FFFFFF" }}>
        <h2 className="font-display" style={{ fontSize: 36, fontWeight: 500, color: "#1F1F1F", marginBottom: 12, textAlign: "center" }}>
          Customization
        </h2>
        <p style={{ fontSize: 16, color: "#6D6A64", textAlign: "center", maxWidth: 560, margin: "0 auto 40px" }}>
          Every panel can be customized to match your property's identity and atmosphere.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
          {[
            { title: "Shape & Size", desc: "Custom dimensions and surfboard shapes to fit your shower zone." },
            { title: "Graphics & Artwork", desc: "Custom painted artwork, local ocean themes and brand elements." },
            { title: "Color Palette", desc: "Color adapted to match your property's visual style." },
            { title: "Material Finish", desc: "Different surface finishes for indoor and outdoor use." },
          ].map((c) => (
            <div key={c.title} className="card" style={{ padding: "24px 20px" }}>
              <h4 style={{ fontSize: 16, fontWeight: 600, color: "#1F1F1F", marginBottom: 8 }}>{c.title}</h4>
              <p style={{ fontSize: 14, color: "#6D6A64", lineHeight: 1.6 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </FadeSection>

      {/* Production & Shipping note */}
      <FadeSection style={{ backgroundColor: "#FAF7F1" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }} className="feature-grid">
          <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5DED2", borderRadius: 16, padding: "32px 28px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B8754D", marginBottom: 12 }}>
              Production
            </div>
            <h3 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: "#1F1F1F", marginBottom: 12 }}>
              Handmade with care
            </h3>
            <p style={{ fontSize: 15, color: "#6D6A64", lineHeight: 1.7 }}>
              Each shower panel is individually crafted in our workshop. We work with you on shape, graphics and finish before production begins.
            </p>
          </div>
          <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5DED2", borderRadius: 16, padding: "32px 28px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6C9AA3", marginBottom: 12 }}>
              Shipping
            </div>
            <h3 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: "#1F1F1F", marginBottom: 12 }}>
              International delivery
            </h3>
            <p style={{ fontSize: 15, color: "#6D6A64", lineHeight: 1.7 }}>
              We have experience shipping custom pieces internationally. Each order is carefully packed for safe delivery to your location.
            </p>
          </div>
        </div>
      </FadeSection>

      {/* CTA */}
      <FadeSection style={{ background: "linear-gradient(135deg, #1F1F1F 0%, #2d2d2d 100%)", color: "#fff" }}>
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
          <h2 className="font-display" style={{ fontSize: 36, fontWeight: 500, color: "#fff", marginBottom: 16 }}>
            Ready to add a surfboard shower panel to your property?
          </h2>
          <p style={{ fontSize: 16, color: "#a09d97", lineHeight: 1.7, marginBottom: 32 }}>
            Share your space details and we'll suggest the right design direction and format for your project.
          </p>
          <Link href="/contact?interest=shower-panels">
            <span className="btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
              Request Shower Panel Proposal
            </span>
          </Link>
        </div>
      </FadeSection>

      <style>{`
        @media (max-width: 768px) {
          .feature-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
        }
      `}</style>
    </div>
  );
}
