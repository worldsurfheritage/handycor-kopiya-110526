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
    slug: "surfboard-shower-panels",
    title: "Surf Life · Collection 03",
    iconLabel: "01",
    description: "Design strategies for luxury outdoor shower spaces in hotels, villas and coastal resorts. Surfboard panels as the statement focal piece.",
    color: "#7BAEB8",
    bg: "#EFF6F8",
  },
  {
    slug: "decorative-surfboards-interior",
    title: "The Dusty Quiver · Collection 01",
    iconLabel: "02",
    description: "Large-format hand-painted surfboard wall art for hotel lobbies, surf retail and branded residences. Custom dimensions and branding.",
    color: "#C4855A",
    bg: "#F9F0E8",
  },
  {
    slug: "ocean-lighting-restaurants",
    title: "Ocean Lights · Collection 02",
    iconLabel: "03",
    description: "Sculptural ocean animal chandeliers for restaurant interiors, beach clubs and hotel F&B spaces. Sizing, placement, custom options.",
    color: "#7BAEB8",
    bg: "#EFF6F8",
  },
  {
    slug: "decorative-surfboards-interior",
    title: "Decorative Surfboards",
    iconLabel: "04",
    description: "Large-format wall art for hotel lobbies, branded residences and surf retail. Custom branding and dimension options for B2B projects.",
    color: "#C4855A",
    bg: "#F9F0E8",
  },
  {
    slug: "airbnb-vacation-rental-decor",
    title: "Airbnb & Vacation Rental Decor",
    iconLabel: "05",
    description: "Coastal decor strategies that drive bookings, improve listing photography and generate 5-star reviews for vacation rental properties.",
    color: "#7BAEB8",
    bg: "#EFF6F8",
  },
  {
    slug: "coastal-hospitality-design",
    title: "Coastal Hospitality Design",
    iconLabel: "06",
    description: "Design principles behind the world's best beach hotels — authenticity, restraint, texture and the role of handcrafted statement pieces.",
    color: "#C4855A",
    bg: "#F9F0E8",
  },
];

const articles = [
  {
    slug: "outdoor-shower-ideas",
    category: "Surf Life",
    categoryColor: "#7BAEB8",
    title: "3 Outdoor Shower Ideas for Luxury Hotels & Villas",
    excerpt: "From tropical garden showers to minimalist poolside designs — how leading hospitality brands create unforgettable outdoor shower experiences.",
    image: "/products/p19.jpg",
    readTime: "6 min read",
    relatedProduct: { label: "Explore Shower Panels", href: "/shower-panels" },
  },
  {
    slug: "surfboard-shower-panels",
    category: "Surf Life",
    categoryColor: "#7A9E87",
    title: "Surfboard Shower Panels: The Statement Piece for Coastal Properties",
    excerpt: "Why interior designers and resort developers are choosing hand-painted surfboard panels as the focal point of outdoor shower areas.",
    image: "/products/custom1.jpg",
    readTime: "5 min read",
    relatedProduct: { label: "View Shower Panel Collection", href: "/shower-panels" },
  },
  {
    slug: "ocean-lighting-restaurants",
    category: "Ocean Lights",
    categoryColor: "#7BAEB8",
    title: "Ocean Animal Lighting: How Restaurants Create Iconic Interiors",
    excerpt: "Shark chandeliers, whale pendants, manta ray sculptures — handcrafted ocean lighting is reshaping restaurant and bar design.",
    image: "/products/ocean-lights-whale-full.jpg",
    readTime: "7 min read",
    relatedProduct: { label: "Explore Ocean Lighting", href: "/ocean-lighting" },
  },
  {
    slug: "decorative-surfboards-interior",
    category: "The Dusty Quiver",
    categoryColor: "#C4855A",
    title: "Vintage Surfboards as Wall Art: The Spirit of 1950s–60s Surf Culture",
    excerpt: "Hand-shaped longboards from the golden era of surfing — how authentic vintage-style boards bring history, character and craftsmanship to hotels, restaurants and coastal residences.",
    image: "/products/dusty-quiver-bar.jpg",
    readTime: "5 min read",
    relatedProduct: { label: "View Surfboard Collection", href: "/decorative-surfboards" },
  },
  {
    slug: "airbnb-vacation-rental-decor",
    category: "Airbnb & Vacation Rental Decor",
    categoryColor: "#7BAEB8",
    title: "Coastal Decor That Gets Your Airbnb Featured — and Booked",
    excerpt: "Superhosts and property managers share what visual elements drive bookings and 5-star reviews for coastal vacation rentals.",
    image: "/products/p5.jpg",
    readTime: "6 min read",
    relatedProduct: { label: "Discuss a Custom Project", href: "/contact" },
  },
  {
    slug: "coastal-hospitality-design",
    category: "Coastal Hospitality Design",
    categoryColor: "#C4855A",
    title: "Coastal Hospitality Design: Principles Behind the Best Beach Hotels",
    excerpt: "What separates a forgettable beach hotel from an instagrammable destination — materials, texture, light and handcrafted detail.",
    image: "/products/p7.jpg",
    readTime: "8 min read",
    relatedProduct: { label: "Request a B2B Proposal", href: "/contact" },
  },
];

export default function DesignGuidePage() {
  return (
    <div style={{ backgroundColor: "var(--color-bg)", minHeight: "100vh" }}>
      <SEO
        title="Coastal Design Guide for Hotels, Restaurants & Airbnb | Handycor"
        description="Ideas, practical guides and design strategies for surfboard shower panels, ocean animal lighting, decorative surfboards and custom coastal decor for hotels, restaurants and vacation rentals."
        canonical="https://handycor.com/design-guide"
      />

      {/* ── HERO ── */}
      <div style={{ paddingTop: 140, paddingBottom: 0, paddingLeft: 24, paddingRight: 24, maxWidth: 1280, margin: "0 auto" }}>
        <FadeSection>
          <span style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12, fontWeight: 500,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: "var(--color-ocean)", display: "block", marginBottom: 20,
          }}>
            B2B Resource Library · Hotels · Restaurants · Airbnb · Interior Design
          </span>
          <h1 className="font-display" style={{
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 400, fontStyle: "italic",
            color: "var(--color-text)", lineHeight: 1.1, marginBottom: 24,
          }}>
            Coastal Design Guide for Hospitality<br />and Vacation Rental Spaces
          </h1>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18, fontWeight: 300,
            color: "var(--color-muted)", lineHeight: 1.7,
            maxWidth: 760, marginBottom: 56,
          }}>
            Ideas, practical guides and design strategies for surfboard shower panels, ocean animal lighting, decorative surfboards and custom coastal decor — for hotels, restaurants, Airbnb properties and beach houses.
          </p>
        </FadeSection>

        {/* ── AUDIENCE TAGS ── */}
        <FadeSection>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 80 }}>
            {["Hotel Owners", "Interior Designers", "Airbnb Superhosts", "Restaurant Owners", "Property Developers", "Coastal Architects"].map((tag) => (
              <span key={tag} style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 13, fontWeight: 400,
                color: "var(--color-muted)",
                backgroundColor: "var(--color-bg-white)",
                border: "1px solid var(--color-border)",
                borderRadius: 50, padding: "7px 16px",
              }}>{tag}</span>
            ))}
          </div>
        </FadeSection>
      </div>

      {/* ── CATEGORY CARDS ── */}
      <div style={{ backgroundColor: "var(--color-bg-white)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)", padding: "64px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <FadeSection>
            <h2 className="font-display" style={{
              fontSize: 32, fontWeight: 400, fontStyle: "italic",
              color: "var(--color-text)", marginBottom: 40,
            }}>
              Browse by category
            </h2>
          </FadeSection>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 20,
          }}>
            {categories.map((cat) => (
              <FadeSection key={cat.slug}>
                <Link href={`/design-guide/${cat.slug}`}>
                  <div style={{
                    backgroundColor: cat.bg,
                    borderRadius: 16,
                    padding: "28px 28px 28px",
                    border: `1px solid ${cat.color}22`,
                    cursor: "pointer",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    display: "flex", flexDirection: "column", gap: 12,
                  }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 32px rgba(28,26,22,0.07)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                    }}
                  >
                    <span style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 11, fontWeight: 600,
                      letterSpacing: "0.15em",
                      color: cat.color,
                      opacity: 0.7,
                    }}>{cat.iconLabel}</span>
                    <div style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 20, fontWeight: 400, fontStyle: "italic",
                      color: "var(--color-text)",
                    }}>{cat.title}</div>
                    <div style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14, fontWeight: 300,
                      color: "var(--color-muted)", lineHeight: 1.55,
                    }}>{cat.description}</div>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 6,
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 13, fontWeight: 500,
                      color: cat.color, marginTop: 4,
                    }}>
                      Read articles <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </FadeSection>
            ))}
          </div>
        </div>
      </div>

      {/* ── ARTICLES ── */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 24px 0" }}>
        <FadeSection>
          <h2 className="font-display" style={{
            fontSize: 32, fontWeight: 400, fontStyle: "italic",
            color: "var(--color-text)", marginBottom: 40,
          }}>
            All articles
          </h2>
        </FadeSection>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
          gap: 32,
        }}>
          {articles.map((article, i) => (
            <FadeSection key={article.slug} style={{ animationDelay: `${i * 0.07}s` }}>
              <Link href={`/design-guide/${article.slug}`}>
                <div style={{
                  backgroundColor: "var(--color-bg-white)",
                  borderRadius: 20, overflow: "hidden",
                  border: "1px solid var(--color-border)",
                  cursor: "pointer",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                  display: "flex", flexDirection: "column",
                }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 48px rgba(28,26,22,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  }}
                >
                  {/* Image */}
                  <div style={{ height: 220, overflow: "hidden", position: "relative", flexShrink: 0 }}>
                    <img src={article.image} alt={article.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
                    <span style={{
                      position: "absolute", top: 16, left: 16,
                      backgroundColor: "rgba(254,252,248,0.93)",
                      borderRadius: 50, padding: "5px 14px",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 11, fontWeight: 500,
                      letterSpacing: "0.12em", textTransform: "uppercase",
                      color: article.categoryColor,
                    }}>{article.category}</span>
                  </div>

                  {/* Content */}
                  <div style={{ padding: "24px 28px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "var(--color-muted)", marginBottom: 10 }}>
                      {article.readTime}
                    </div>
                    <h3 className="font-display" style={{
                      fontSize: 21, fontWeight: 400, fontStyle: "italic",
                      color: "var(--color-text)", lineHeight: 1.3, marginBottom: 12,
                    }}>{article.title}</h3>
                    <p style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14, fontWeight: 300,
                      color: "var(--color-muted)", lineHeight: 1.6,
                      marginBottom: 24, flex: 1,
                    }}>{article.excerpt}</p>

                    {/* CTAs */}
                    <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: 18, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 6,
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 14, fontWeight: 500,
                        color: "var(--color-text)",
                      }}>
                        Read Article <ArrowRight size={14} />
                      </span>
                      <Link href={article.relatedProduct.href}>
                        <span onClick={(e) => e.stopPropagation()} style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 13, fontWeight: 400,
                          color: "var(--color-ocean)",
                          borderBottom: "1px solid var(--color-seafoam)",
                          paddingBottom: 1, cursor: "pointer",
                        }}>
                          {article.relatedProduct.label}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </Link>
            </FadeSection>
          ))}
        </div>
      </div>

      {/* ── BOTTOM CTA ── */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 24px 100px" }}>
        <FadeSection>
          <div style={{
            background: "linear-gradient(135deg, #1C1A16 0%, #2C2820 100%)",
            borderRadius: 24, padding: "64px 72px",
            display: "flex", alignItems: "center",
            justifyContent: "space-between", gap: 40, flexWrap: "wrap",
          }}>
            <div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12, fontWeight: 500,
                letterSpacing: "0.18em", textTransform: "uppercase",
                color: "#7BAEB8", marginBottom: 16,
              }}>Custom B2B Projects</div>
              <h3 className="font-display" style={{
                fontSize: "clamp(28px, 3vw, 42px)",
                fontWeight: 400, fontStyle: "italic",
                color: "#F5F0E8", lineHeight: 1.2, marginBottom: 14,
              }}>
                Need a custom piece<br />for your property?
              </h3>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16, fontWeight: 300,
                color: "#7A7569", lineHeight: 1.6, maxWidth: 460,
              }}>
                We work with hotels, designers and developers globally — from single statement pieces to full-property installations. Custom sizing, palette matching and branding available.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, flexShrink: 0 }}>
              <Link href="/contact">
                <span className="btn-primary" style={{ fontSize: 15, padding: "14px 32px", display: "block", textAlign: "center" }}>
                  Request a B2B Proposal
                </span>
              </Link>
              <Link href="/contact">
                <span style={{
                  display: "block", textAlign: "center",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14, fontWeight: 400,
                  color: "#B8D4D8",
                  borderBottom: "1px solid rgba(184,212,216,0.3)",
                  paddingBottom: 2, cursor: "pointer",
                }}>
                  Discuss a Custom Project
                </span>
              </Link>
            </div>
          </div>
        </FadeSection>
      </div>

    </div>
  );
}
