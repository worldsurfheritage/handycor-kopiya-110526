import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";

const collections = [
  { label: "The Dusty Quiver", sub: "Vintage boards with a past", href: "https://worldsurfheritage.com", external: true },
  { label: "Ocean Lights", sub: "Coastal lighting, handcrafted", href: "/ocean-lighting" },
  { label: "Surf Life", sub: "Outdoor showers & lifestyle", href: "/surf-life" },
];

const navLinks = [
  { label: "Our Work", href: "/our-work" },
  { label: "Design Guide", href: "/design-guide" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setCollectionsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCollectionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        backgroundColor: scrolled ? "rgba(250,247,241,0.97)" : "rgba(250,247,241,0.0)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #E5DED2" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{
        maxWidth: 1280, margin: "0 auto", padding: "0 24px",
        height: 68, display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>

        {/* Logo */}
        <Link href="/">
          <span style={{ cursor: "pointer", textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
            <img src="/logo.jpg" alt="Handycor" style={{ height: 40, width: 40, borderRadius: 8, objectFit: "cover" }} />
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, color: "#1F1F1F", letterSpacing: "0.02em" }}>
              Handycor
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 28 }} className="hidden-mobile">

          {/* Collections dropdown */}
          <div ref={dropdownRef} style={{ position: "relative" }}>
            <button
              onClick={() => setCollectionsOpen(!collectionsOpen)}
              style={{
                fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500,
                color: collectionsOpen ? "#1F1F1F" : "#6D6A64",
                background: "none", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 4, padding: 0,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1F1F1F")}
              onMouseLeave={(e) => { if (!collectionsOpen) e.currentTarget.style.color = "#6D6A64"; }}
            >
              Collections
              <ChevronDown size={14} style={{ transition: "transform 0.2s", transform: collectionsOpen ? "rotate(180deg)" : "rotate(0deg)" }} />
            </button>

            {collectionsOpen && (
              <div style={{
                position: "absolute", top: "calc(100% + 16px)", left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#FEFCF8",
                border: "1px solid #E5DED2",
                borderTop: "3px solid #C4855A",
                borderRadius: 4,
                padding: "8px 0",
                minWidth: 260,
                boxShadow: "0 8px 32px rgba(28,26,22,0.10)",
              }}>
                {collections.map((col) => {
                  const inner = (
                    <div
                      style={{ padding: "14px 24px", cursor: "pointer", transition: "background 0.15s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#F5F0E8")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: "#1C1A16", marginBottom: 3 }}>
                        {col.label}
                      </div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#7A7569", fontWeight: 300 }}>
                        {col.sub}
                      </div>
                    </div>
                  );
                  return col.external ? (
                    <a key={col.href} href={col.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                      {inner}
                    </a>
                  ) : (
                    <Link key={col.href} href={col.href}>
                      {inner}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Other links */}
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, color: "#6D6A64", cursor: "pointer", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#1F1F1F")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6D6A64")}
              >
                {link.label}
              </span>
            </Link>
          ))}

          <Link href="/contact">
            <span className="btn-primary" style={{ fontSize: 14, padding: "10px 22px" }}>
              Request a B2B Proposal
            </span>
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="show-mobile"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#1F1F1F", padding: 8 }}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ backgroundColor: "rgba(250,247,241,0.99)", borderTop: "1px solid #E5DED2", padding: "20px 24px 32px" }}>

          {/* Collections section */}
          <div style={{ padding: "8px 0 4px", fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: "#C4855A", borderBottom: "1px solid #E5DED2", marginBottom: 4 }}>
            Collections
          </div>
          {collections.map((col) => {
            const inner = (
              <div style={{ padding: "12px 0 12px 12px", borderBottom: "1px solid #E5DED2", cursor: "pointer" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: "#1F1F1F" }}>{col.label}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#7A7569", marginTop: 2 }}>{col.sub}</div>
              </div>
            );
            return col.external ? (
              <a key={col.href} href={col.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                {inner}
              </a>
            ) : (
              <Link key={col.href} href={col.href}>
                {inner}
              </Link>
            );
          })}

          {/* Other links */}
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <div style={{ padding: "12px 0", fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 500, color: "#1F1F1F", borderBottom: "1px solid #E5DED2", cursor: "pointer" }}>
                {link.label}
              </div>
            </Link>
          ))}

          <Link href="/contact">
            <div className="btn-primary" style={{ marginTop: 20, textAlign: "center" }}>
              Request a B2B Proposal
            </div>
          </Link>
        </div>
      )}

      <style>{`
        @media (min-width: 769px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </header>
  );
}
