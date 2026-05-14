import { Link } from "wouter";
import { useFadeIn } from "../hooks/useFadeIn";
import { CheckCircle2 } from "lucide-react";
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
  { src: "/products/p4.jpg", label: "Decorative Surfboard — Coastal Interior" },
  { src: "/products/p5.jpg", label: "Surfboard Wall Art — Lobby" },
  { src: "/products/p12.jpg", label: "Custom Surfboard — Restaurant" },
  { src: "/products/p17.jpg", label: "Surf Heritage — Branded Space" },
];

export default function DecorativeSurfboardsPage() {
  return (
    <div>
      <SEO
        title="The Dusty Quiver — Vintage Decorative Surfboards | Handycor"
        description="Handcrafted decorative surfboards inspired by real surf history. 53 designs for interiors, lobbies, restaurants and coastal spaces. Ships worldwide."
        canonical="https://handycor.com/decorative-surfboards"
        ogImage="https://handycor.com/products/p4.jpg"
        schema={{
          "@context": "https://schema.org",
          "@type": "Product",
          "name": "The Dusty Quiver — Decorative Surfboards Collection",
          "description": "Handcrafted decorative surfboards inspired by real surf history. 53 designs for hotel lobbies, restaurants, surf shops and coastal interiors. Custom dimensions available.",
          "image": "https://handycor.com/products/p4.jpg",
          "brand": { "@type": "Brand", "name": "Handycor" },
          "url": "https://worldsurfheritage.com",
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
      <div style={{ backgroundColor: "#FAF7F1", paddingTop: 120, paddingBottom: 80, paddingLeft: 24, paddingRight: 24 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="feature-grid">
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B8754D", marginBottom: 16 }}>
                The Dusty Quiver · Collection 01
              </div>
              <h1 className="font-display" style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 500, color: "#1F1F1F", marginBottom: 20, lineHeight: 1.15 }}>
                Vintage boards with a past
              </h1>
              <p style={{ fontSize: 18, color: "#6D6A64", lineHeight: 1.7, marginBottom: 36 }}>
                Wall-mounted surfboards and custom coastal decor — surf heritage pieces for interiors, lobbies and branded spaces that tell a real story.
              </p>
              <a href="https://worldsurfheritage.com" target="_blank" rel="noopener noreferrer">
                <span className="btn-primary" style={{ fontSize: 16 }}>Explore The Dusty Quiver →</span>
              </a>
            </div>
            <div>
              <img
                src="/products/p4.jpg"
                alt="Decorative Surfboard"
                style={{ width: "100%", height: 460, objectFit: "cover", borderRadius: 16 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <FadeSection style={{ backgroundColor: "#FFFFFF" }}>
        <h2 className="font-display" style={{ fontSize: 36, fontWeight: 500, color: "#1F1F1F", marginBottom: 36, textAlign: "center" }}>
          The Dusty Quiver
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
              Where The Dusty Quiver works
            </h2>
            <p style={{ fontSize: 16, color: "#6D6A64", lineHeight: 1.8, marginBottom: 24 }}>
              Decorative surfboards bring instant coastal atmosphere to any interior space.
            </p>
            {[
              "Hotel lobbies and reception areas",
              "Restaurant and café walls",
              "Vacation rental living spaces",
              "Photo zones and Instagram walls",
              "Surf shops and coastal retail",
              "Office spaces with coastal identity",
            ].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, fontSize: 15, color: "#1F1F1F" }}>
                <CheckCircle2 size={16} style={{ color: "#B8754D", flexShrink: 0 }} />
                {item}
              </div>
            ))}
          </div>
          <div>
            <img
              src="/products/p17.jpg"
              alt="Where surfboards work"
              style={{ width: "100%", height: 380, objectFit: "cover", borderRadius: 16 }}
            />
          </div>
        </div>
      </FadeSection>

      {/* Surf heritage + custom branding */}
      <FadeSection style={{ backgroundColor: "#FFFFFF" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }} className="feature-grid">
          <div style={{ backgroundColor: "#FAF7F1", border: "1px solid #E5DED2", borderRadius: 16, padding: "36px 32px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B8754D", marginBottom: 16 }}>
              Surf Heritage Direction
            </div>
            <h3 className="font-display" style={{ fontSize: 24, fontWeight: 600, color: "#1F1F1F", marginBottom: 14 }}>
              Visual storytelling through surf culture
            </h3>
            <p style={{ fontSize: 15, color: "#6D6A64", lineHeight: 1.8 }}>
              Each board can tell a story — local surf history, destination culture, ocean wildlife or a specific era of surf design. We work with you to define the visual direction that connects your space with coastal identity.
            </p>
          </div>
          <div style={{ backgroundColor: "#FAF7F1", border: "1px solid #E5DED2", borderRadius: 16, padding: "36px 32px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6C9AA3", marginBottom: 16 }}>
              Custom Branding
            </div>
            <h3 className="font-display" style={{ fontSize: 24, fontWeight: 600, color: "#1F1F1F", marginBottom: 14 }}>
              Your brand, your story on every board
            </h3>
            <p style={{ fontSize: 15, color: "#6D6A64", lineHeight: 1.8 }}>
              Property names, brand logos, custom color systems and unique artwork — decorative surfboards can be fully branded to reinforce your hotel, restaurant or rental property's visual identity.
            </p>
          </div>
        </div>
      </FadeSection>

      {/* CTA */}
      <FadeSection style={{ background: "linear-gradient(135deg, #1F1F1F 0%, #2d2d2d 100%)", color: "#fff" }}>
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
          <h2 className="font-display" style={{ fontSize: 36, fontWeight: 500, color: "#fff", marginBottom: 16 }}>
            Explore The Dusty Quiver collection
          </h2>
          <p style={{ fontSize: 16, color: "#a09d97", lineHeight: 1.7, marginBottom: 32 }}>
            53 designs rooted in real surf history — vintage boards, iconic breaks, heritage destinations. Shop at worldsurfheritage.com.
          </p>
          <a href="https://worldsurfheritage.com" target="_blank" rel="noopener noreferrer">
            <span className="btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
              Visit worldsurfheritage.com →
            </span>
          </a>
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
