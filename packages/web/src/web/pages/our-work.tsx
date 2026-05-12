import { Link } from "wouter";
import { useFadeIn } from "../hooks/useFadeIn";
import { ArrowRight, ExternalLink } from "lucide-react";
import SEO from "../components/SEO";

function FadeSection({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="fade-in" style={style}>
      {children}
    </div>
  );
}

const projects = [
  {
    id: "vampire-penguin",
    client: "Vampire Penguin",
    location: "Ellenton, FL",
    type: "Custom Lighting + Custom Tables",
    description:
      "Full interior fit-out for this beloved Florida snow cream café. We crafted whale-shaped ceiling lights with intricate laser-cut patterns and a full set of custom surfboard dining tables — each hand-painted with unique ocean artwork.",
    highlight: "6 custom ceiling lights + 8 surfboard tables",
    photos: [
      { src: "/work/vampire-penguin-interior.jpg", caption: "Main hall with whale ceiling lights" },
      { src: "/work/vampire-penguin-light.jpg", caption: "Close-up of whale pendant light" },
      { src: "/work/vampire-penguin-mural.jpg", caption: "Dining area with custom tables" },
      { src: "/work/vampire-penguin-table1.jpg", caption: "Custom surfboard table — Turtles print" },
      { src: "/work/vampire-penguin-table2.jpg", caption: "Custom surfboard table — Save the Manatees" },
      { src: "/work/vampire-penguin-gallery.jpg", caption: "Gallery wall corridor" },
    ],
    tags: ["Ocean Lighting", "Custom Tables", "Interior Fit-out"],
    url: "https://maps.google.com/?q=6202+US+Highway+301+N,+Ellenton,+FL+34222",
  },
  {
    id: "johnny-mangos",
    client: "Johnny Mangos Tiki Bar & Grill",
    location: "Jupiter, FL",
    type: "Custom Surfboard Tables",
    description:
      "A full set of branded surfboard tables for this iconic Jupiter tiki bar. Each table features the Johnny Mangos octopus logo hand-printed on a distressed driftwood background — designed to withstand outdoor Florida conditions while making every guest stop and look.",
    highlight: "Custom-printed surfboard tables with branded octopus artwork",
    photos: [
      { src: "/work/johnny-mangos-installed.jpg", caption: "Surfboard tables installed on the open terrace" },
      { src: "/work/johnny-mangos-night.jpg", caption: "Table on the terrace — night atmosphere" },
      { src: "/work/johnny-mangos-table1.jpg", caption: "Octopus surfboard table — daylight detail" },
      { src: "/work/johnny-mangos-designs.jpg", caption: "Design mockups — Sunset & Jupiter Lighthouse prints" },
    ],
    tags: ["Custom Tables", "Branded Furniture", "Outdoor"],
    url: "https://maps.google.com/?q=71+E+Indiantown+Rd+%23805,+Jupiter,+FL+33477",
  },
  {
    id: "ten-prime",
    client: "Ten Prime Seafood",
    location: "Providence, RI",
    type: "Custom Ceiling Sculptures",
    description:
      "A series of large-scale whale sculptures installed on the ceiling of this upscale Providence seafood restaurant. Painted white to blend with the classic molded ceiling, the whales add a striking nautical presence without disrupting the refined ambiance.",
    highlight: "Large-scale whale ceiling sculptures in white finish",
    photos: [
      { src: "/work/ten-prime-ceiling.jpg", caption: "Whale sculptures during installation" },
      { src: "/work/ten-prime-bar.jpg", caption: "Bar area — evening atmosphere with sculptures above" },
    ],
    tags: ["Ocean Lighting", "Ceiling Sculptures", "Fine Dining"],
    url: "https://maps.google.com/?q=123+Empire+St,+Providence,+RI+02903",
  },
  {
    id: "palacio-atlantico",
    client: "Palacio Atlantico",
    location: "Punta Goleta, Cabarete",
    type: "Custom Lighting + Wall Decor",
    description:
      "A tropical interior package for this Caribbean resort. We created a surfboard-shaped ceiling light with a hand-painted palm leaf design — a perfect fit for the lush painted ceiling — plus a custom decorative board with monstera leaf artwork for the feature wall.",
    highlight: "Palm leaf surfboard ceiling light + monstera wall board",
    photos: [
      { src: "/work/midtown-ceiling.jpg", caption: "Surfboard ceiling light — palm leaf design" },
      { src: "/work/midtown-board.jpg", caption: "Custom monstera board — feature wall decor" },
    ],
    tags: ["Ocean Lighting", "Wall Decor", "Resort"],
    url: "https://maps.google.com/?q=Punta+Goleta+Cabarete",
  },
  {
    id: "midtown-surf",
    client: "Midtown Surf Shop",
    location: "USA",
    type: "Custom Lighting",
    description:
      "A striking white whale ceiling light installed as the centrepiece of this surf and lifestyle boutique. Clean lines, coastal energy — exactly what the space needed.",
    highlight: "White whale ceiling light",
    photos: [
      { src: "/work/midtown-shop.jpg", caption: "Full shop interior — whale light as the centrepiece", position: "center 25%" },
    ],
    tags: ["Ocean Lighting", "Retail"],
    url: "https://maps.google.com/?q=Midtown+Surf+Shop",
  },
];

const comingSoon: { client: string; location: string; type: string }[] = [];

export default function OurWorkPage() {
  return (
    <div style={{ backgroundColor: "#FAF7F1", minHeight: "100vh" }}>
      <SEO
        title="Our Work — Real Projects for Restaurants, Hotels & Surf Venues | Handycor"
        description="See how Handycor pieces look in real spaces — Vampire Penguin, Johnny Mangos Tiki Bar, Ten Prime Seafood and more. Custom lighting, tables and coastal decor."
        canonical="https://probing-salute424.runable.site/our-work"
        ogImage="https://probing-salute424.runable.site/work/vampire-penguin-interior.jpg"
      />
      {/* Hero */}
      <section
        style={{
          paddingTop: 140,
          paddingBottom: 80,
          paddingLeft: 24,
          paddingRight: 24,
          textAlign: "center",
          backgroundColor: "#F5F0E8",
        }}
      >
        <FadeSection>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#7BAEB8",
              marginBottom: 16,
            }}
          >
            Real Projects · Real Spaces
          </p>
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(38px, 6vw, 68px)",
              fontWeight: 700,
              fontStyle: "italic",
              color: "#1F1F1F",
              lineHeight: 1.1,
              marginBottom: 20,
              maxWidth: 700,
              margin: "0 auto 20px",
            }}
          >
            Our Work
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 18,
              fontWeight: 300,
              color: "#6D6A64",
              maxWidth: 580,
              margin: "0 auto 40px",
              lineHeight: 1.7,
            }}
          >
            Every piece is made to order. Here's what we've built for restaurants, cafés, surf shops, and hospitality venues across the US and Caribbean.
          </p>
        </FadeSection>
      </section>

      {/* Projects */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px" }}>
        {projects.map((project) => (
          <FadeSection key={project.id}>
            <div
              style={{
                marginBottom: 100,
                backgroundColor: "#FEFCF8",
                borderRadius: 20,
                overflow: "hidden",
                boxShadow: "0 2px 32px rgba(0,0,0,0.06)",
              }}
            >
              {/* Project header */}
              <div
                style={{
                  padding: "48px 48px 40px",
                  borderBottom: "1px solid #E5DED2",
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 24,
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 12,
                          fontWeight: 500,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "#7BAEB8",
                          backgroundColor: "#EFF6F8",
                          padding: "4px 12px",
                          borderRadius: 100,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2
                    className="font-display"
                    style={{
                      fontSize: "clamp(28px, 4vw, 44px)",
                      fontWeight: 700,
                      fontStyle: "italic",
                      color: "#1F1F1F",
                      marginBottom: 6,
                    }}
                  >
                    {project.client}
                  </h2>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 15,
                      color: "#9D9992",
                      marginBottom: 20,
                    }}
                  >
                    {project.location} · {project.type}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 16,
                      fontWeight: 300,
                      color: "#4A4744",
                      maxWidth: 640,
                      lineHeight: 1.7,
                      marginBottom: 16,
                    }}
                  >
                    {project.description}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      fontWeight: 500,
                      color: "#C4855A",
                    }}
                  >
                    → {project.highlight}
                  </p>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#7BAEB8",
                    textDecoration: "none",
                    flexShrink: 0,
                  }}
                >
                  <ExternalLink size={14} />
                  View on Maps
                </a>
              </div>

              {/* Photo grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                  gap: 2,
                }}
              >
                {project.photos.map((photo, i) => (
                  <div
                    key={i}
                    style={{
                      position: "relative",
                      overflow: "hidden",
                      aspectRatio: i === 0 ? "16/9" : "4/3",
                      gridColumn: i === 0 ? "1 / -1" : "auto",
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: (photo as any).position || "center",
                        transition: "transform 0.5s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: "linear-gradient(transparent, rgba(0,0,0,0.5))",
                        padding: "32px 20px 16px",
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 13,
                          color: "rgba(255,255,255,0.85)",
                          margin: 0,
                        }}
                      >
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeSection>
        ))}
      </section>

      {/* Coming Soon: other clients */}
      {comingSoon.length > 0 && <section
        style={{
          backgroundColor: "#F5F0E8",
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeSection>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#C4855A",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              Also in Our Portfolio
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(28px, 4vw, 42px)",
                fontWeight: 700,
                fontStyle: "italic",
                color: "#1F1F1F",
                textAlign: "center",
                marginBottom: 48,
              }}
            >
              More Happy Clients
            </h2>
          </FadeSection>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 20,
            }}
          >
            {comingSoon.map((c, i) => (
              <FadeSection key={i}>
                <div
                  style={{
                    backgroundColor: "#FEFCF8",
                    borderRadius: 14,
                    padding: "28px 28px",
                    border: "1px solid #E5DED2",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#7BAEB8",
                      marginBottom: 10,
                    }}
                  >
                    {c.type}
                  </p>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      fontStyle: "italic",
                      color: "#1F1F1F",
                      marginBottom: 6,
                    }}
                  >
                    {c.client}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      color: "#9D9992",
                    }}
                  >
                    {c.location}
                  </p>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>}

      {/* Etsy social proof */}
      <section
        style={{
          backgroundColor: "#1F1F1F",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <FadeSection>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#7BAEB8",
              marginBottom: 16,
            }}
          >
            Verified Reviews
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 700,
              fontStyle: "italic",
              color: "#FEFCF8",
              marginBottom: 16,
            }}
          >
            Hundreds of Happy Buyers on Etsy
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 17,
              fontWeight: 300,
              color: "#B0ADA7",
              maxWidth: 520,
              margin: "0 auto 40px",
              lineHeight: 1.7,
            }}
          >
            Our Etsy shop has real reviews from buyers around the world — read what they say about quality, craftsmanship, and service.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://www.etsy.com/shop/Handycor"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              See Our Etsy Reviews
              <ExternalLink size={16} />
            </a>
            <Link href="/contact">
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 15,
                  fontWeight: 500,
                  color: "#FEFCF8",
                  border: "1px solid rgba(255,255,255,0.25)",
                  borderRadius: 8,
                  padding: "12px 24px",
                  cursor: "pointer",
                  textDecoration: "none",
                }}
              >
                Request a B2B Proposal
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>
        </FadeSection>
      </section>
    </div>
  );
}
