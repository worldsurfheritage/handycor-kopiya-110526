import { Link } from "wouter";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#1F1F1F",
        color: "#fff",
        padding: "60px 24px 32px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 48,
            marginBottom: 48,
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 24,
                fontWeight: 600,
                marginBottom: 12,
                color: "#fff",
              }}
            >
              Handycor
            </div>
            <p style={{ fontSize: 14, color: "#a09d97", lineHeight: 1.7, maxWidth: 220 }}>
              Handmade surf-inspired decor, lighting and custom pieces for coastal hospitality spaces.
            </p>
            <p style={{ fontSize: 13, color: "#6D6A64", marginTop: 16 }}>
              Made in Ukraine · Shipped Internationally
            </p>
          </div>

          {/* Products */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: "#6D6A64", textTransform: "uppercase", marginBottom: 16 }}>
              Products
            </div>
            {[
              { label: "Shower Panels", href: "/shower-panels" },
              { label: "Ocean Lighting", href: "/ocean-lighting" },
              { label: "Decorative Surfboards", href: "/decorative-surfboards" },
              { label: "Custom Projects", href: "/#custom" },
            ].map((l) => (
              <Link key={l.href} href={l.href}>
                <div style={{ fontSize: 14, color: "#a09d97", marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#a09d97")}
                >
                  {l.label}
                </div>
              </Link>
            ))}
          </div>

          {/* Who we work with */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: "#6D6A64", textTransform: "uppercase", marginBottom: 16 }}>
              For
            </div>
            {["Hotels & Resorts", "Airbnb & Vacation Rentals", "Restaurants & Cafés", "Interior Designers", "Surf Shops"].map((l) => (
              <div key={l} style={{ fontSize: 14, color: "#a09d97", marginBottom: 10 }}>
                {l}
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: "#6D6A64", textTransform: "uppercase", marginBottom: 16 }}>
              Contact
            </div>
            <Link href="/contact">
              <div
                className="btn-primary"
                style={{ display: "inline-flex", fontSize: 14, padding: "11px 22px", marginBottom: 16 }}
              >
                Request a B2B Proposal
              </div>
            </Link>
            <p style={{ fontSize: 14, color: "#a09d97", lineHeight: 1.7 }}>
              Custom orders and international projects welcome.
            </p>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #2d2d2d", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 13, color: "#6D6A64" }}>
            © {new Date().getFullYear()} Handycor. All rights reserved.
          </p>
          <p style={{ fontSize: 13, color: "#6D6A64" }}>
            Custom Surf-Inspired Decor for Hotels, Restaurants & Coastal Properties
          </p>
        </div>
      </div>
    </footer>
  );
}
