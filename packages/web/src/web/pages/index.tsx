import React from "react";
import { Link } from "wouter";
import { useFadeIn } from "../hooks/useFadeIn";
import SEO from "../components/SEO";
import {
  Hotel,
  Home,
  UtensilsCrossed,
  Paintbrush,
  ShoppingBag,
  Waves,
  Star,
  Users,
  Palette,
  Anchor,
  Hand,
  Globe,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

// ─── Image Placeholder Component ───────────────────────────────────────────
function ImgPlaceholder({
  label,
  height = 420,
  rounded = 16,
  src,
}: {
  label: string;
  height?: number;
  rounded?: number;
  src?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: rounded,
        overflow: "hidden",
        background: "#E8DCC8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 12,
        color: "#6D6A64",
        position: "relative",
      }}
    >
      {src ? (
        <img
          src={src}
          alt={label}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <>
          <Waves size={32} style={{ opacity: 0.4 }} />
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              textAlign: "center",
              padding: "0 16px",
              opacity: 0.6,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {label}
          </span>
        </>
      )}
    </div>
  );
}

// ─── Section wrapper with fade-in ──────────────────────────────────────────
function Section({
  children,
  style = {},
  fullWidth = false,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  fullWidth?: boolean;
}) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="fade-in" style={style}>
      {fullWidth ? children : <div className="section">{children}</div>}
    </div>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FAF7F1",
        display: "flex",
        alignItems: "center",
        paddingTop: 68,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 70% 50%, rgba(108,154,163,0.08) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(184,117,77,0.06) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "80px 24px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }}
        className="hero-grid"
      >
        {/* Left: text */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: "rgba(108,154,163,0.12)",
              color: "#5a8891",
              padding: "6px 14px",
              borderRadius: 50,
              fontSize: 13,
              fontWeight: 500,
              marginBottom: 28,
              letterSpacing: "0.03em",
            }}
          >
            <Waves size={14} />
            Handmade Coastal Decor & Lighting
          </div>
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(36px, 5vw, 62px)",
              fontWeight: 500,
              lineHeight: 1.15,
              color: "#1F1F1F",
              marginBottom: 24,
              letterSpacing: "-0.02em",
            }}
          >
            Custom Surf-Inspired Decor for Hotels, Restaurants and Coastal Properties
          </h1>
          <p
            style={{
              fontSize: 18,
              color: "#6D6A64",
              lineHeight: 1.7,
              marginBottom: 36,
              maxWidth: 480,
            }}
          >
            Handmade shower panels, ocean animal lighting and decorative surfboards designed to give hospitality spaces a strong coastal identity.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 36 }}>
            <Link href="/contact">
              <span className="btn-primary">Request a B2B Proposal</span>
            </Link>
            <a href="#products">
              <span className="btn-secondary">View Product Lines</span>
            </a>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              color: "#6D6A64",
            }}
          >
            <CheckCircle2 size={15} style={{ color: "#B8754D", flexShrink: 0 }} />
            Handmade in Ukraine. Shipped internationally. Custom projects available.
          </div>
        </div>

        {/* Right: image */}
        <div style={{ position: "relative" }}>
          <ImgPlaceholder
            label="Surfboard Shower Panel · Outdoor Shower · Coastal Property"
            height={520}
            src="/products/p19.jpg"
          />
          {/* Floating badge */}
          <div
            style={{
              position: "absolute",
              bottom: 24,
              left: -20,
              backgroundColor: "#fff",
              border: "1px solid #E5DED2",
              borderRadius: 12,
              padding: "14px 18px",
              boxShadow: "0 8px 32px rgba(31,31,31,0.1)",
              maxWidth: 200,
            }}
          >
            <div
              className="font-display"
              style={{ fontSize: 22, fontWeight: 600, color: "#B8754D" }}
            >
              B2B Ready
            </div>
            <div style={{ fontSize: 12, color: "#6D6A64", marginTop: 2 }}>
              Custom orders · International shipping
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </div>
  );
}

// ─── Who We Work With ───────────────────────────────────────────────────────
function WhoWeWorkWith() {
  const cards = [
    {
      icon: <Hotel size={22} />,
      title: "Hotels & Resorts",
      desc: "Signature decor for coastal hospitality spaces.",
    },
    {
      icon: <Home size={22} />,
      title: "Airbnb & Vacation Rentals",
      desc: "Visual upgrades that help properties stand out in photos.",
    },
    {
      icon: <UtensilsCrossed size={22} />,
      title: "Restaurants & Cafés",
      desc: "Ocean-inspired lighting and decor for memorable interiors.",
    },
    {
      icon: <Paintbrush size={22} />,
      title: "Interior Designers",
      desc: "Custom pieces for coastal, surf and hospitality projects.",
    },
    {
      icon: <ShoppingBag size={22} />,
      title: "Surf Shops & Coastal Retail",
      desc: "Decorative boards and ocean-themed pieces for retail environments.",
    },
  ];

  return (
    <Section style={{ backgroundColor: "#FFFFFF" }}>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 500,
            color: "#1F1F1F",
            marginBottom: 16,
          }}
        >
          Made for spaces that need to be remembered
        </h2>
        <p
          style={{
            fontSize: 17,
            color: "#6D6A64",
            maxWidth: 620,
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          Handycor works with businesses and property owners who want more than standard coastal decor. Our pieces are created for interiors, outdoor shower zones, restaurants, cafés, vacation rentals and hospitality spaces where atmosphere matters.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 20,
        }}
      >
        {cards.map((c) => (
          <div
            key={c.title}
            className="card"
            style={{ padding: "28px 24px" }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: "rgba(108,154,163,0.12)",
                color: "#6C9AA3",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
              }}
            >
              {c.icon}
            </div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 17,
                fontWeight: 600,
                color: "#1F1F1F",
                marginBottom: 8,
              }}
            >
              {c.title}
            </h3>
            <p style={{ fontSize: 14, color: "#6D6A64", lineHeight: 1.6 }}>{c.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── Product Lines ──────────────────────────────────────────────────────────
function ProductLines() {
  const products = [
    {
      title: "Surf Life",
      sub: "Outdoor showers & lifestyle",
      desc: "Wall-mounted shower panels shaped like surfboards for outdoor showers, pool areas, beach houses, boutique hotels and vacation rentals.",
      cta: "Explore Surf Life",
      href: "/surf-life",
      img: "/products/surf-life-v2.jpg",
      label: "Surfboard Shower Panel · Outdoor Shower",
    },
    {
      title: "Ocean Lights",
      sub: "Coastal lighting, handcrafted",
      desc: "Handmade lighting inspired by sharks, whales, rays and ocean life — created for restaurants, cafés and memorable coastal interiors.",
      cta: "Explore Ocean Lights",
      href: "/ocean-lighting",
      img: "/products/ocean-lights-two-whales.jpg",
      label: "Ocean Animal Lighting · Restaurant Interior",
    },
    {
      title: "The Dusty Quiver",
      sub: "Vintage boards with a past",
      desc: "Wall-mounted surfboards, surf heritage pieces and custom boards for interiors, photo zones, lobbies and branded spaces.",
      cta: "Explore The Dusty Quiver",
      href: "https://worldsurfheritage.com",
      external: true,
      img: "/products/dusty-quiver-hero.jpg",
      label: "Decorative Surfboard · Coastal Interior",
    },
  ];

  return (
    <Section id="products">
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 500,
            color: "#1F1F1F",
            marginBottom: 12,
          }}
        >
          Three collections. One coastal language.
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 28,
        }}
      >
        {products.map((p) => (
          <div
            key={p.title}
            className="card"
            style={{ overflow: "hidden" }}
          >
            <div style={{ height: 280, overflow: "hidden" }}>
              <img
                src={p.img}
                alt={p.label}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
            <div style={{ padding: "28px 24px" }}>
              {"sub" in p && (
                <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C4855A", marginBottom: 8 }}>
                  {p.sub}
                </div>
              )}
              <h3
                className="font-display"
                style={{ fontSize: 22, fontWeight: 600, color: "#1F1F1F", marginBottom: 10 }}
              >
                {p.title}
              </h3>
              <p style={{ fontSize: 15, color: "#6D6A64", lineHeight: 1.7, marginBottom: 20 }}>
                {p.desc}
              </p>
              {"external" in p && p.external ? (
                <a href={p.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                  <span className="btn-outline-accent" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    {p.cta} <ArrowRight size={14} />
                  </span>
                </a>
              ) : (
                <Link href={p.href}>
                  <span className="btn-outline-accent" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    {p.cta} <ArrowRight size={14} />
                  </span>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── Why B2B ────────────────────────────────────────────────────────────────
function WhyB2B() {
  const points = [
    {
      icon: <Star size={20} />,
      title: "Strong visual impact",
      desc: "Pieces that immediately change how a space feels and photographs.",
    },
    {
      icon: <Users size={20} />,
      title: "Guest-friendly atmosphere",
      desc: "Ideal for hospitality spaces where visual memory matters.",
    },
    {
      icon: <Palette size={20} />,
      title: "Custom design options",
      desc: "Artwork, colors, size and theme can be adapted to the property.",
    },
    {
      icon: <Waves size={20} />,
      title: "Surf and coastal identity",
      desc: "Products connect the space with ocean lifestyle and surf culture.",
    },
    {
      icon: <Hand size={20} />,
      title: "Handmade production",
      desc: "Each piece is created with attention to shape, detail and finish.",
    },
    {
      icon: <Globe size={20} />,
      title: "International shipping",
      desc: "Experience with custom orders and international delivery.",
    },
  ];

  return (
    <Section style={{ backgroundColor: "#FFFFFF" }}>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 500,
            color: "#1F1F1F",
          }}
        >
          Designed for atmosphere, photos and commercial spaces
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        {points.map((p) => (
          <div
            key={p.title}
            style={{
              display: "flex",
              gap: 16,
              padding: "24px 20px",
              borderRadius: 14,
              border: "1px solid #E5DED2",
              backgroundColor: "#FAF7F1",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                backgroundColor: "rgba(184,117,77,0.1)",
                color: "#B8754D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {p.icon}
            </div>
            <div>
              <h4
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#1F1F1F",
                  marginBottom: 6,
                }}
              >
                {p.title}
              </h4>
              <p style={{ fontSize: 14, color: "#6D6A64", lineHeight: 1.6 }}>{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── Feature Section ────────────────────────────────────────────────────────
function FeatureSection({
  label,
  headline,
  body,
  cta,
  ctaHref,
  imgSrc,
  imgLabel,
  reverse = false,
  bg = "#FAF7F1",
}: {
  label?: string;
  headline: string;
  body: string | React.ReactNode;
  cta: string;
  ctaHref: string;
  imgSrc: string;
  imgLabel: string;
  reverse?: boolean;
  bg?: string;
}) {
  return (
    <Section style={{ backgroundColor: bg }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
          direction: reverse ? "rtl" : "ltr",
        }}
        className="feature-grid"
      >
        <div style={{ direction: "ltr" }}>
          {label && (
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#B8754D",
                marginBottom: 16,
              }}
            >
              {label}
            </div>
          )}
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(26px, 3.5vw, 40px)",
              fontWeight: 500,
              color: "#1F1F1F",
              marginBottom: 20,
              lineHeight: 1.2,
            }}
          >
            {headline}
          </h2>
          <div
            style={{
              fontSize: 16,
              color: "#6D6A64",
              lineHeight: 1.8,
              marginBottom: 32,
            }}
          >
            {body}
          </div>
          <Link href={ctaHref}>
            <span className="btn-primary">{cta}</span>
          </Link>
        </div>

        <div style={{ direction: "ltr" }}>
          <ImgPlaceholder label={imgLabel} height={460} src={imgSrc} />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .feature-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
            direction: ltr !important;
          }
        }
      `}</style>
    </Section>
  );
}

// ─── Custom Projects ────────────────────────────────────────────────────────
function CustomProjects() {
  const options = [
    "Custom artwork",
    "Local ocean wildlife themes",
    "Surf history and destination-inspired graphics",
    "Brand names or property names",
    "Color adaptation",
    "Size adaptation",
    "Project-based product sets",
  ];

  return (
    <Section id="custom" style={{ backgroundColor: "#FFFFFF" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }}
        className="feature-grid"
      >
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#6C9AA3",
              marginBottom: 16,
            }}
          >
            Custom Projects
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(26px, 3.5vw, 40px)",
              fontWeight: 500,
              color: "#1F1F1F",
              marginBottom: 20,
            }}
          >
            Custom pieces for places with their own story
          </h2>
          <p style={{ fontSize: 16, color: "#6D6A64", lineHeight: 1.8, marginBottom: 28 }}>
            Every property has its own atmosphere. Handycor can adapt shape, graphics, size, color and theme to match a hotel, rental property, restaurant, café or surf-inspired interior.
          </p>
          <div style={{ marginBottom: 32 }}>
            {options.map((o) => (
              <div
                key={o}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 10,
                  fontSize: 15,
                  color: "#1F1F1F",
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: "#B8754D",
                    flexShrink: 0,
                  }}
                />
                {o}
              </div>
            ))}
          </div>
          <Link href="/contact">
            <span className="btn-primary">Discuss a Custom Project</span>
          </Link>
        </div>

        <div>
          <ImgPlaceholder
            label="Custom Coastal Project · Workshop · Handmade Production"
            height={460}
            src="/products/p12.jpg"
          />
        </div>
      </div>
    </Section>
  );
}

// ─── Case Study ─────────────────────────────────────────────────────────────
function CaseStudy() {
  return (
    <Section style={{ backgroundColor: "#FAF7F1" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 500,
            color: "#1F1F1F",
            marginBottom: 16,
          }}
        >
          From single products to complete visual concepts
        </h2>
        <p
          style={{
            fontSize: 17,
            color: "#6D6A64",
            maxWidth: 600,
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          Handycor pieces can work as standalone accents or as part of a complete hospitality concept — from decorative surfboards and shower panels to ocean animal lighting and custom furniture.
        </p>
      </div>

      <div
        style={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #E5DED2",
          borderRadius: 20,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
        }}
        className="case-grid"
      >
        <div style={{ height: 360 }}>
          <img
            src="/products/p5.jpg"
            alt="Florida Café Project"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div style={{ padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#B8754D",
              marginBottom: 16,
            }}
          >
            Hospitality Project Example
          </div>
          <h3
            className="font-display"
            style={{ fontSize: 26, fontWeight: 600, color: "#1F1F1F", marginBottom: 16 }}
          >
            Florida Café
          </h3>
          <p style={{ fontSize: 15, color: "#6D6A64", lineHeight: 1.8, marginBottom: 28 }}>
            For a café project in Florida, Handycor created custom surf-inspired tables and ocean-themed lighting to support a memorable guest experience and a strong visual identity.
          </p>
          <Link href="/contact">
            <span
              className="btn-outline-accent"
              style={{ display: "inline-flex", alignItems: "center", gap: 6, alignSelf: "flex-start" }}
            >
              View Project Examples <ArrowRight size={14} />
            </span>
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .case-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Section>
  );
}

// ─── Reviews ────────────────────────────────────────────────────────────────
const REVIEWS = [
  {
    text: "Absolutely stunning. We ordered two custom boards for our beachfront restaurant and every single guest asks about them. The craftsmanship is exceptional — better than the photos.",
    name: "Jessica M.",
    location: "Florida, USA",
  },
  {
    text: "Ordered a whale shark light for our surf shop ceiling. The detail in the laser-cut panels is incredible. Communication was fast, shipping was well-packaged. Will order again.",
    name: "Tom R.",
    location: "California, USA",
  },
  {
    text: "We've been decorating vacation rentals for years and Handycor pieces are hands-down the best investment. Guests photograph them, leave reviews mentioning them. Worth every penny.",
    name: "Natalie B.",
    location: "Costa Rica",
  },
];

function Reviews() {
  return (
    <section style={{ backgroundColor: "#FAF7F1", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#B8754D", marginBottom: 14 }}>
            Trusted by Owners Worldwide
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 500, color: "#1F1F1F", marginBottom: 0 }}>
            What our clients say
          </h2>
        </div>

        {/* Etsy stats bar */}
        <div
          style={{
            display: "flex",
            gap: 0,
            justifyContent: "center",
            flexWrap: "wrap",
            backgroundColor: "#FFFFFF",
            border: "1px solid #E5DED2",
            borderRadius: 16,
            padding: "28px 40px",
            marginBottom: 48,
          }}
        >
          {[
            { value: "4,000+", label: "Orders fulfilled" },
            { value: "900+", label: "Etsy reviews" },
            { value: "5.0 ★", label: "Average rating" },
            { value: "Star Seller", label: "Etsy badge" },
          ].map((s, i, arr) => (
            <div
              key={s.label}
              style={{
                textAlign: "center",
                padding: "0 36px",
                borderRight: i < arr.length - 1 ? "1px solid #E5DED2" : "none",
                flex: "1 1 140px",
              }}
            >
              <div className="font-display" style={{ fontSize: 28, fontWeight: 600, color: "#B8754D", marginBottom: 4 }}>
                {s.value}
              </div>
              <div style={{ fontSize: 13, color: "#6D6A64", letterSpacing: "0.03em" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Quote cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: 24,
          }}
        >
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5DED2",
                borderRadius: 16,
                padding: "32px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ fontSize: 18, color: "#B8754D", letterSpacing: 2 }}>★★★★★</div>
              <p
                className="font-display"
                style={{
                  fontSize: 16,
                  fontStyle: "italic",
                  color: "#1F1F1F",
                  lineHeight: 1.75,
                  margin: 0,
                  flexGrow: 1,
                }}
              >
                "{r.text}"
              </p>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1F1F1F" }}>{r.name}</div>
                <div style={{ fontSize: 13, color: "#6D6A64", marginTop: 2 }}>{r.location}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Etsy CTA */}
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <a
            href="https://www.etsy.com/shop/Handycor"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 14,
              fontWeight: 600,
              color: "#B8754D",
              textDecoration: "none",
              letterSpacing: "0.04em",
            }}
          >
            See all 900+ reviews on Etsy →
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Process ────────────────────────────────────────────────────────────────
function Process() {
  const steps = [
    {
      n: "01",
      title: "Send project details",
      desc: "Share your space, location, photos or idea.",
    },
    {
      n: "02",
      title: "Choose product direction",
      desc: "Select shower panels, lighting, decorative surfboards or a custom set.",
    },
    {
      n: "03",
      title: "Receive proposal",
      desc: "We prepare the design direction, scope and quote.",
    },
    {
      n: "04",
      title: "Approve production",
      desc: "Your custom pieces are produced after confirmation.",
    },
    {
      n: "05",
      title: "International shipping",
      desc: "We prepare the order for safe delivery to your location.",
    },
  ];

  return (
    <Section style={{ backgroundColor: "#FFFFFF" }}>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 500,
            color: "#1F1F1F",
          }}
        >
          Simple process for B2B and custom projects
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 24,
        }}
      >
        {steps.map((s, i) => (
          <div key={s.n} style={{ position: "relative" }}>
            {i < steps.length - 1 && (
              <div
                style={{
                  position: "absolute",
                  top: 22,
                  right: -12,
                  width: 24,
                  height: 1,
                  backgroundColor: "#E8DCC8",
                  zIndex: 1,
                }}
                className="step-connector"
              />
            )}
            <div style={{ padding: "28px 20px", backgroundColor: "#FAF7F1", borderRadius: 14, border: "1px solid #E5DED2" }}>
              <div
                className="font-display"
                style={{
                  fontSize: 32,
                  fontWeight: 600,
                  color: "#E8DCC8",
                  marginBottom: 12,
                  lineHeight: 1,
                }}
              >
                {s.n}
              </div>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: "#1F1F1F", marginBottom: 8 }}>
                {s.title}
              </h4>
              <p style={{ fontSize: 13, color: "#6D6A64", lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .step-connector { display: none !important; }
        }
      `}</style>
    </Section>
  );
}

// ─── About / Workshop ───────────────────────────────────────────────────────
function About() {
  return (
    <Section id="about" style={{ backgroundColor: "#FAF7F1" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }}
        className="feature-grid"
      >
        <div>
          <ImgPlaceholder
            label="Workshop · Handmade Production · Coastal Decor"
            height={420}
            src="/products/p3.jpg"
          />
        </div>
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#B8754D",
              marginBottom: 16,
            }}
          >
            About Handycor
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(26px, 3.5vw, 40px)",
              fontWeight: 500,
              color: "#1F1F1F",
              marginBottom: 20,
            }}
          >
            Handmade coastal pieces from our workshop
          </h2>
          <p style={{ fontSize: 16, color: "#6D6A64", lineHeight: 1.8, marginBottom: 20 }}>
            Handycor is a small workshop creating handmade surf-inspired decor, lighting and custom pieces for international clients.
          </p>
          <p style={{ fontSize: 16, color: "#6D6A64", lineHeight: 1.8 }}>
            Our work is shaped by ocean culture, craftsmanship and the idea that a single strong object can change the atmosphere of a space.
          </p>
        </div>
      </div>
    </Section>
  );
}

// ─── Final CTA ──────────────────────────────────────────────────────────────
// ─── FAQ ─────────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: "What types of businesses order from Handycor?",
    a: "Hotels, boutique resorts, Airbnb superhosts, vacation rental managers, restaurants, beach clubs, surf shops, interior designers and property developers. We work exclusively on B2B orders.",
  },
  {
    q: "Can I order custom sizes or designs?",
    a: "Yes. All three collections accept custom orders — dimensions, color palette, design motifs and branding can be adapted to your specific project requirements.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes. Handycor ships to any country worldwide. Every piece is carefully packaged to protect handcrafted work during transit.",
  },
  {
    q: "How do I get a quote or proposal?",
    a: "Fill out the B2B inquiry form on our Contact page. Describe your project, space and product interest — we will respond with a proposal direction.",
  },
  {
    q: "Where are products made?",
    a: "All Handycor products are handcrafted in Ukraine by skilled artisans. Each piece is unique and made to order.",
  },
  {
    q: "What is the price range?",
    a: "Pricing depends on size, complexity and quantity. We operate in the premium handcraft segment. B2B proposals with pricing are provided after reviewing your project details.",
  },
];

function FAQ() {
  const ref = useFadeIn();
  const [open, setOpen] = React.useState<number | null>(null);

  return (
    <section ref={ref} className="fade-in" style={{ backgroundColor: "#FFFFFF", padding: "100px 24px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#B8754D", marginBottom: 14 }}>
            FAQ
          </div>
          <h2 className="font-display" style={{ fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 500, color: "#1F1F1F" }}>
            Common questions
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {FAQS.map((faq, i) => (
            <div
              key={i}
              style={{
                borderTop: "1px solid #E5DED2",
                borderBottom: i === FAQS.length - 1 ? "1px solid #E5DED2" : "none",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: "none",
                  border: "none",
                  padding: "24px 0",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <span style={{ fontSize: 17, fontWeight: 500, color: "#1F1F1F", lineHeight: 1.4 }}>
                  {faq.q}
                </span>
                <span style={{ fontSize: 22, color: "#B8754D", flexShrink: 0, transition: "transform 0.2s", transform: open === i ? "rotate(45deg)" : "none" }}>
                  +
                </span>
              </button>
              {open === i && (
                <p style={{ fontSize: 16, color: "#6D6A64", lineHeight: 1.75, paddingBottom: 24, margin: 0 }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <Section
      style={{
        background: "linear-gradient(135deg, #1F1F1F 0%, #2d2d2d 100%)",
        color: "#fff",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            backgroundColor: "rgba(108,154,163,0.2)",
            color: "#6C9AA3",
            padding: "6px 14px",
            borderRadius: 50,
            fontSize: 13,
            fontWeight: 500,
            marginBottom: 28,
          }}
        >
          <Anchor size={14} />
          Start Your Project
        </div>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 500,
            color: "#fff",
            marginBottom: 20,
            lineHeight: 1.2,
          }}
        >
          Let's create a visual signature for your property
        </h2>
        <p style={{ fontSize: 17, color: "#a09d97", lineHeight: 1.7, marginBottom: 40 }}>
          Tell us about your space, location and idea. We will suggest the product line and design direction that fits your project.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/contact">
            <span className="btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
              Request a B2B Proposal
            </span>
          </Link>
          <Link href="/contact">
            <span
              className="btn-secondary"
              style={{
                color: "#fff",
                borderColor: "rgba(255,255,255,0.3)",
                fontSize: 16,
                padding: "16px 32px",
              }}
            >
              Send Project Details
            </span>
          </Link>
        </div>
      </div>
    </Section>
  );
}

// ─── Main Export ────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div>
      <SEO
        title="Handycor — Handmade Coastal Decor & Lighting for Hotels, Restaurants and Properties"
        description="Custom surf-inspired decor, ocean animal lighting and surfboard shower panels for hospitality spaces. B2B orders, international shipping. Handmade in Ukraine."
        canonical="https://probing-salute424.runable.site/"
        ogImage="https://probing-salute424.runable.site/products/p19.jpg"
      />
      <Hero />
      <WhoWeWorkWith />
      <ProductLines />
      <WhyB2B />
      <FeatureSection
        label="Shower Panels"
        headline="Outdoor showers can become a signature feature"
        body={
          <>
            <p style={{ marginBottom: 12 }}>
              A shower area is often treated as a purely functional space. For coastal properties, beach houses, resorts and vacation rentals, it can become one of the most photographed and memorable details.
            </p>
            <p>
              Handycor surfboard shower panels turn outdoor showers into strong visual elements that support the atmosphere of the entire property.
            </p>
          </>
        }
        cta="Request Shower Panel Proposal"
        ctaHref="/contact"
        imgSrc="/products/p7.jpg"
        imgLabel="Surfboard Shower Panel · Installed Outdoors"
      />
      <FeatureSection
        label="Ocean Lighting"
        headline="Lighting that becomes part of the story"
        body="Our ocean animal lights are designed not only to illuminate a space, but to become a recognizable interior feature. Sharks, whales, rays and other ocean-inspired forms work especially well in restaurants, cafés, surf bars and coastal hospitality interiors."
        cta="Request Lighting Proposal"
        ctaHref="/contact"
        imgSrc="/products/ocean-lights-v2.jpg"
        imgLabel="Ocean Animal Light · Restaurant · Café Interior"
        reverse
        bg="#FFFFFF"
      />
      <FeatureSection
        label="Decorative Surfboards"
        headline="Surfboards as visual storytelling"
        body="Decorative surfboards can connect a space with surf culture, local coastal history or a custom brand story. They work well in lobbies, restaurants, rental homes, photo zones and retail interiors."
        cta="Request Surfboard Decor Proposal"
        ctaHref="/contact"
        imgSrc="/products/p5.jpg"
        imgLabel="Decorative Surfboard · Coastal Interior Wall"
      />
      <CustomProjects />
      <CaseStudy />
      <Reviews />
      <Process />
      <About />
      <FAQ />
      <FinalCTA />
    </div>
  );
}
