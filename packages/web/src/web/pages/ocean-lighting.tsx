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
  { src: "/products/ocean-lights-v2.jpg", label: "Ocean Animal Light — Restaurant Interior" },
  { src: "/products/p2.jpg", label: "Café — Coastal Lighting" },
  { src: "/products/p10.jpg", label: "Surf Bar — Ocean Themed Lighting" },
  { src: "/products/p11.jpg", label: "Hospitality Interior — Ocean Decor" },
];

const animalForms = [
  { name: "Shark", desc: "Dynamic form, great for surf bars and beach restaurants." },
  { name: "Whale", desc: "Elegant and calming, ideal for boutique hotels and cafés." },
  { name: "Manta Ray", desc: "Dramatic wingspan, perfect for large ceiling installations." },
  { name: "Sea Turtle", desc: "Warm and friendly, works well in family-friendly spaces." },
  { name: "Octopus", desc: "Detailed and striking, unique statement piece." },
  { name: "Custom forms", desc: "Any ocean creature or custom shape — made to order." },
];

export default function OceanLightingPage() {
  return (
    <div>
      <SEO
        title="Ocean Lights — Handcrafted Ocean Animal Lighting | Handycor"
        description="Handmade shark, whale, ray and ocean-inspired lighting for restaurants, cafés and coastal hospitality spaces. Custom orders, worldwide delivery."
        canonical="https://handycor.com/ocean-lighting"
        ogImage="https://handycor.com/products/ocean-lights-v2.jpg"
        schema={{
          "@context": "https://schema.org",
          "@type": "Product",
          "name": "Ocean Lights — Ocean Animal Lighting Collection",
          "description": "Handmade shark, whale, manta ray and ocean-inspired chandeliers and pendant lights for restaurants, beach clubs and coastal hospitality spaces. Custom sizes and species available.",
          "image": "https://handycor.com/products/ocean-lights-v2.jpg",
          "brand": { "@type": "Brand", "name": "Handycor" },
          "url": "https://handycor.com/ocean-lighting",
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
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6C9AA3", marginBottom: 16 }}>
                Product Line
              </div>
              <h1 className="font-display" style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 500, color: "#1F1F1F", marginBottom: 20, lineHeight: 1.15 }}>
                Ocean Animal Lighting for Restaurants and Hospitality Spaces
              </h1>
              <p style={{ fontSize: 18, color: "#6D6A64", lineHeight: 1.7, marginBottom: 36 }}>
                Handmade shark, whale, ray and ocean-inspired lighting for spaces that need a strong coastal character.
              </p>
              <Link href="/contact?interest=ocean-lighting">
                <span className="btn-primary" style={{ fontSize: 16 }}>Request Lighting Proposal</span>
              </Link>
            </div>
            <div>
              <img
                src="/products/ocean-lights-v2.jpg"
                alt="Ocean Animal Lighting"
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
              Ocean animal lighting works in any coastal hospitality space where you want to create a memorable interior feature.
            </p>
            {[
              "Restaurants and seafood dining rooms",
              "Cafés and surf bars",
              "Hotel lobbies and corridors",
              "Beach resort common areas",
              "Coastal retail stores and surf shops",
              "Private villas and vacation rentals",
            ].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, fontSize: 15, color: "#1F1F1F" }}>
                <CheckCircle2 size={16} style={{ color: "#6C9AA3", flexShrink: 0 }} />
                {item}
              </div>
            ))}
          </div>
          <div>
            <img
              src="/products/p2.jpg"
              alt="Ocean lighting in use"
              style={{ width: "100%", height: 380, objectFit: "cover", borderRadius: 16 }}
            />
          </div>
        </div>
      </FadeSection>

      {/* Available forms */}
      <FadeSection style={{ backgroundColor: "#FFFFFF" }}>
        <h2 className="font-display" style={{ fontSize: 36, fontWeight: 500, color: "#1F1F1F", marginBottom: 12, textAlign: "center" }}>
          Available animal forms
        </h2>
        <p style={{ fontSize: 16, color: "#6D6A64", textAlign: "center", maxWidth: 560, margin: "0 auto 40px" }}>
          Each form is handmade and can be adapted in size, color and finish for your space.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
          {animalForms.map((f) => (
            <div key={f.name} className="card" style={{ padding: "24px 20px" }}>
              <h4 style={{ fontSize: 17, fontWeight: 600, color: "#1F1F1F", marginBottom: 8, fontFamily: "'Playfair Display', serif" }}>{f.name}</h4>
              <p style={{ fontSize: 14, color: "#6D6A64", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </FadeSection>

      {/* Hospitality use cases */}
      <FadeSection style={{ backgroundColor: "#FAF7F1" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="feature-grid">
          <div>
            <img
              src="/products/p22.jpg"
              alt="Ocean lighting hospitality"
              style={{ width: "100%", height: 400, objectFit: "cover", borderRadius: 16 }}
            />
          </div>
          <div>
            <h2 className="font-display" style={{ fontSize: 36, fontWeight: 500, color: "#1F1F1F", marginBottom: 20 }}>
              Why hospitality spaces choose ocean lighting
            </h2>
            <p style={{ fontSize: 16, color: "#6D6A64", lineHeight: 1.8, marginBottom: 20 }}>
              Ocean animal lights don't just illuminate — they become the defining visual element of a space. Guests photograph them, share them and remember them.
            </p>
            <p style={{ fontSize: 16, color: "#6D6A64", lineHeight: 1.8 }}>
              For restaurants, cafés and bars, a statement lighting piece creates a distinctive identity that sets the space apart from competitors.
            </p>
          </div>
        </div>
      </FadeSection>

      {/* CTA */}
      <FadeSection style={{ background: "linear-gradient(135deg, #1F1F1F 0%, #2d2d2d 100%)", color: "#fff" }}>
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
          <h2 className="font-display" style={{ fontSize: 36, fontWeight: 500, color: "#fff", marginBottom: 16 }}>
            Ready to add ocean lighting to your space?
          </h2>
          <p style={{ fontSize: 16, color: "#a09d97", lineHeight: 1.7, marginBottom: 32 }}>
            Tell us about your space and we'll suggest the right form, size and placement for your project.
          </p>
          <Link href="/contact?interest=ocean-lighting">
            <span className="btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
              Request Lighting Proposal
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
