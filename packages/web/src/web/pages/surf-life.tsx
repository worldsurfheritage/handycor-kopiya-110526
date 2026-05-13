import { Link } from "wouter";
import { useFadeIn } from "../hooks/useFadeIn";
import { ArrowRight } from "lucide-react";
import SEO from "../components/SEO";

function FadeSection({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="fade-in" style={style}>
      {children}
    </div>
  );
}

const categories = [
  {
    id: "showers",
    label: "Indoor & Outdoor Showers",
    tag: "Collection 03 · A",
    title: "Surfboard shower panels for coastal properties",
    description:
      "Custom surfboard-shaped shower panels for outdoor showers, poolside areas, beach houses, vacation rentals and boutique hotels. Handpainted, weatherproof, made to measure.",
    image: "/products/p19.jpg",
    gallery: [
      { src: "/products/p7.jpg", label: "Surfboard Panel — Outdoor Installation" },
      { src: "/surf-life/shower-hero.jpg", label: "Shower Panel — Poolside" },
      { src: "/products/custom1.jpg", label: "Tropical Outdoor Shower Panel" },
      { src: "/products/custom3.jpg", label: "Coastal Shower Panel" },
    ],
    cta: { label: "Request Shower Panel Proposal", href: "/contact?interest=shower-panels" },
    color: "#B8754D",
  },
  {
    id: "mirrors",
    label: "Surfboard Mirrors",
    tag: "Collection 03 · B",
    title: "Statement mirrors shaped like surfboards",
    description:
      "Handcrafted surfboard-shaped mirrors that bring coastal energy to any interior. Each piece is unique — designed to anchor a wall, define a room, and tell a story about the ocean.",
    image: "/surf-life/mirror-2.jpg",
    gallery: [
      { src: "/surf-life/mirror-1.jpg", label: "Surfboard Mirror — Coastal Interior" },
      { src: "/surf-life/mirror-2.jpg", label: "Surfboard Mirror — Hotel Lobby" },
      { src: "/surf-life/mirror-3.jpg", label: "Surfboard Mirror — Minimalist" },
    ],
    cta: { label: "Enquire About Mirrors", href: "/contact?interest=mirrors" },
    color: "#7BAEB8",
  },
  {
    id: "billiard",
    label: "Billiard Lights",
    tag: "Collection 03 · C",
    title: "Surfboard billiard & pool table lights",
    description:
      "Surfboard-shaped pendant lights designed for billiard tables, bar areas, and hospitality spaces. Functional lighting with the soul of surf culture — a piece that changes the entire character of a room.",
    image: "/surf-life/billiard-1.jpg",
    gallery: [
      "/surf-life/billiard-1.jpg",
      "/surf-life/billiard-2.jpg",
      "/surf-life/billiard-3.jpg",
      "/surf-life/billiard-4.jpg",
      "/surf-life/billiard-5.jpg",
    ],
    cta: { label: "Enquire About Billiard Lights", href: "/contact?interest=billiard-lights" },
    color: "#7A9E87",
  },
];

export default function SurfLifePage() {
  return (
    <div style={{ backgroundColor: "#FAF7F1" }}>
      <SEO
        title="Surf Life Collection — Showers, Mirrors & Billiard Lights | Handycor"
        description="The Surf Life collection by Handycor: custom surfboard shower panels, surfboard mirrors, and billiard lights for coastal hospitality properties."
        canonical="https://handycor.com/surf-life"
        ogImage="https://handycor.com/products/p19.jpg"
      />

      {/* Hero */}
      <div style={{ paddingTop: 130, paddingBottom: 80, paddingLeft: 24, paddingRight: 24 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <FadeSection>
            <div style={{
              fontSize: 11, fontWeight: 600, letterSpacing: "0.22em",
              textTransform: "uppercase", color: "#B8754D", marginBottom: 20,
              fontFamily: "'Inter', sans-serif",
            }}>
              Surf Life · Collection 03
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 700, color: "#1C1A16", lineHeight: 1.15,
              marginBottom: 24, maxWidth: 700,
            }}>
              Objects that carry the spirit of the ocean.
            </h1>
            <p style={{
              fontFamily: "'Inter', sans-serif", fontSize: 17,
              color: "#6D6A64", lineHeight: 1.7, maxWidth: 560, fontWeight: 300,
            }}>
              Three categories. One design language. Made for coastal properties that want interiors guests remember.
            </p>
          </FadeSection>
        </div>
      </div>

      {/* Category nav */}
      <div style={{ borderTop: "1px solid #E5DED2", borderBottom: "1px solid #E5DED2", backgroundColor: "#FAF7F1" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px", display: "flex", gap: 0 }}>
          {categories.map((cat) => (
            <a key={cat.id} href={`#${cat.id}`} style={{
              fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500,
              color: "#6D6A64", textDecoration: "none", padding: "18px 32px 18px 0",
              display: "flex", alignItems: "center", gap: 6,
              transition: "color 0.2s",
            }}
              onMouseEnter={(e) => (e.currentTarget.style.color = cat.color)}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#6D6A64")}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: cat.color, display: "inline-block", flexShrink: 0 }} />
              {cat.label}
            </a>
          ))}
        </div>
      </div>

      {/* Categories */}
      {categories.map((cat, i) => (
        <div key={cat.id} id={cat.id} style={{ borderBottom: "1px solid #E5DED2" }}>

          {/* Category hero */}
          <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px 0" }}>
            <FadeSection>
              <div style={{ display: "grid", gridTemplateColumns: i % 2 === 0 ? "1fr 420px" : "420px 1fr", gap: 64, alignItems: "center" }} className="surf-life-grid">
                <div style={{ order: i % 2 === 0 ? 0 : 1 }} className="surf-life-text">
                  <div style={{
                    fontSize: 11, fontWeight: 600, letterSpacing: "0.2em",
                    textTransform: "uppercase", color: cat.color, marginBottom: 16,
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {cat.tag}
                    {cat.comingSoon && (
                      <span style={{
                        marginLeft: 12, fontSize: 10, backgroundColor: "#F0EBE3",
                        color: "#B0A89A", padding: "2px 8px", borderRadius: 20,
                        verticalAlign: "middle",
                      }}>More photos coming</span>
                    )}
                  </div>
                  <h2 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(24px, 3vw, 38px)",
                    fontWeight: 700, color: "#1C1A16", lineHeight: 1.2, marginBottom: 20,
                  }}>
                    {cat.title}
                  </h2>
                  <p style={{
                    fontFamily: "'Inter', sans-serif", fontSize: 16,
                    color: "#6D6A64", lineHeight: 1.75, fontWeight: 300, marginBottom: 32,
                  }}>
                    {cat.description}
                  </p>
                  <Link href={cat.cta.href}>
                    <a style={{
                      display: "inline-flex", alignItems: "center", gap: 8,
                      fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500,
                      color: cat.color, textDecoration: "none",
                      borderBottom: `1px solid ${cat.color}`, paddingBottom: 2,
                      transition: "opacity 0.2s",
                    }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                    >
                      {cat.cta.label}
                      <ArrowRight size={14} />
                    </a>
                  </Link>
                </div>
                <div style={{ order: i % 2 === 0 ? 1 : 0, borderRadius: 4, overflow: "hidden", aspectRatio: "4/3" }} className="surf-life-img">
                  <img src={cat.image} alt={cat.label} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
              </div>
            </FadeSection>
          </div>

          {/* Gallery */}
          {cat.gallery.length > 0 && (
            <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 24px 80px" }}>
              <FadeSection>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${cat.gallery.length}, 1fr)`,
                  gap: 12,
                }}>
                  {cat.gallery.map((g) => (
                    <div key={g.src} style={{ borderRadius: 4, overflow: "hidden", aspectRatio: "3/4" }}>
                      <img src={g.src} alt={g.label} style={{
                        width: "100%", height: "100%", objectFit: "cover", display: "block",
                        transition: "transform 0.5s ease",
                      }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      />
                    </div>
                  ))}
                </div>
              </FadeSection>
            </div>
          )}
          {cat.gallery.length === 0 && <div style={{ height: 80 }} />}
        </div>
      ))}

      {/* CTA */}
      <FadeSection>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px 100px", textAlign: "center" }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 700, color: "#1C1A16", lineHeight: 1.2, marginBottom: 20,
          }}>
            Looking for something specific?
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif", fontSize: 16,
            color: "#6D6A64", lineHeight: 1.7, maxWidth: 480, margin: "0 auto 36px", fontWeight: 300,
          }}>
            All pieces are custom-made. Tell us about your property and we'll find the right direction.
          </p>
          <Link href="/contact">
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500,
              backgroundColor: "#1C1A16", color: "#FAF7F1",
              padding: "14px 32px", borderRadius: 2, textDecoration: "none", cursor: "pointer",
            }}>
              Start a conversation
              <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </FadeSection>

      <style>{`
        @media (max-width: 768px) {
          .surf-life-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .surf-life-text { order: 1 !important; }
          .surf-life-img { order: 0 !important; }
        }
      `}</style>
    </div>
  );
}
