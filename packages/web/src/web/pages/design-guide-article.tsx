import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useFadeIn } from "../hooks/useFadeIn";

function FadeSection({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="fade-in" style={style}>
      {children}
    </div>
  );
}

const articles: Record<string, {
  category: string;
  categoryColor: string;
  title: string;
  subtitle: string;
  heroImage: string;
  readTime: string;
  softCta: { label: string; href: string };
  content: { heading?: string; body: string }[];
  relatedSlugs: string[];
}> = {
  "outdoor-shower-ideas": {
    category: "Outdoor Shower Ideas",
    categoryColor: "#7BAEB8",
    title: "10 Outdoor Shower Ideas for Luxury Hotels & Villas",
    subtitle: "From tropical garden showers to minimalist poolside designs — how leading hospitality brands create unforgettable outdoor shower experiences.",
    heroImage: "/products/p19.jpg",
    readTime: "6 min read",
    softCta: { label: "Explore Shower Panels", href: "/shower-panels" },
    content: [
      {
        heading: "Why outdoor showers matter in luxury hospitality",
        body: "The outdoor shower has quietly become one of the most photographed and reviewed features in luxury hotels and villas. Guests notice them. They share them. And they remember them long after checkout. In a market where amenities converge, a thoughtfully designed outdoor shower creates genuine differentiation.",
      },
      {
        heading: "1. The surfboard panel shower",
        body: "Hand-painted surfboard panels bring art, texture and coastal identity to outdoor shower spaces. Used vertically as a privacy screen or mounted as a focal backdrop, they work equally well in tropical, Mediterranean and Scandinavian coastal settings. The key is scale — one full-length panel creates more impact than several small pieces.",
      },
      {
        heading: "2. Natural stone with coastal art",
        body: "Pair natural limestone or travertine with a single handcrafted element — a carved wooden shower caddy, an ocean animal sculpture, or a painted panel. The contrast between raw stone and artisan craft creates visual tension that feels intentional and premium.",
      },
      {
        heading: "3. Garden integration",
        body: "The most memorable outdoor showers feel like they grew from the landscape. Surround the space with native plants, use reclaimed timber for framing, and let the shower hardware disappear. The art object — panel, sculpture or carved screen — becomes the punctuation mark.",
      },
      {
        heading: "Specifying for durability",
        body: "All Handycor outdoor pieces are finished with marine-grade sealant and UV-resistant paint. They're designed for permanent outdoor installation in coastal climates — salt air, high humidity, direct sun. For B2B projects, we supply full material specifications and installation guides.",
      },
    ],
    relatedSlugs: ["surfboard-shower-panels", "coastal-hospitality-design"],
  },
  "surfboard-shower-panels": {
    category: "Surfboard Shower Panels",
    categoryColor: "#C4855A",
    title: "Surfboard Shower Panels: The Statement Piece for Coastal Properties",
    subtitle: "Why interior designers and resort developers are choosing hand-painted surfboard panels as the focal point of outdoor shower areas.",
    heroImage: "/products/custom1.jpg",
    readTime: "5 min read",
    softCta: { label: "View Shower Panel Collection", href: "/shower-panels" },
    content: [
      {
        heading: "A new category in hospitality design",
        body: "Surfboard shower panels occupy a unique space between functional architecture and wall art. They provide privacy screening, define the shower zone, and deliver the visual impact of a large-format artwork — all in one piece. That's a rare combination in exterior design.",
      },
      {
        heading: "What makes them work",
        body: "The surfboard shape carries immediate coastal associations — sun, water, freedom. It communicates the spirit of a place before a guest even reads the hotel brochure. When positioned in an outdoor shower, it frames the space and gives guests something genuinely beautiful to experience.",
      },
      {
        heading: "Custom options for B2B projects",
        body: "For hospitality projects we offer full customisation: dimensions from standard longboard (9ft) to oversized statement pieces (12ft+), hand-painted designs matched to your property palette, and optional branding integration. Minimum order for B2B projects is 3 panels.",
      },
      {
        heading: "Installation & logistics",
        body: "Panels ship flat-packed on custom timber frames. Installation requires basic carpentry — panels mount to any solid wall or freestanding timber/steel frame. We supply full installation documentation and can connect you with approved installers in most markets.",
      },
    ],
    relatedSlugs: ["outdoor-shower-ideas", "airbnb-vacation-rental-decor"],
  },
  "ocean-lighting-restaurants": {
    category: "Ocean Lighting for Restaurants",
    categoryColor: "#7BAEB8",
    title: "Ocean Animal Lighting: How Restaurants Create Iconic Interiors",
    subtitle: "Shark chandeliers, whale pendants, manta ray sculptures — handcrafted ocean lighting is reshaping restaurant and bar design.",
    heroImage: "/products/ocean-lights-whale-full.jpg",
    readTime: "7 min read",
    softCta: { label: "Explore Ocean Lighting", href: "/ocean-lighting" },
    content: [
      {
        heading: "The rise of sculptural lighting in hospitality",
        body: "Restaurant interiors are under more scrutiny than ever. With every diner a potential food photographer, the visual backdrop of a meal matters as much as the menu. Sculptural lighting — pieces that are as much art installation as light fixture — has become the defining investment for restaurants that want to be talked about.",
      },
      {
        heading: "Why ocean animals work",
        body: "Marine life carries universal emotional resonance — wonder, freedom, depth. A handcrafted shark chandelier above the bar creates a conversation that continues long after the meal. It works across dining formats: casual surf restaurants, fine dining seafood, beach clubs, coastal hotels.",
      },
      {
        heading: "Positioning and scale",
        body: "Scale is everything with sculptural lighting. Pieces that feel dramatic in a showroom often disappear in a full restaurant. We recommend oversizing by 20–30% from your first instinct. A 2.4m shark above a 6-seat table feels exactly right. Anything smaller reads as decoration rather than statement.",
      },
      {
        heading: "Working with us on restaurant projects",
        body: "We've supplied pieces for restaurant groups, beach clubs and hotel F&B spaces across Europe and beyond. For restaurant projects we can produce custom colourways, adapt dimensions for your ceiling height, and supply multiple units for cohesive installations. Lead time: 6–10 weeks.",
      },
    ],
    relatedSlugs: ["coastal-hospitality-design", "decorative-surfboards-interior"],
  },
  "decorative-surfboards-interior": {
    category: "The Dusty Quiver",
    categoryColor: "#C4855A",
    title: "Vintage Surfboards as Wall Art: The Spirit of 1950s–60s Surf Culture",
    subtitle: "Hand-shaped longboards from the golden era of surfing — how authentic vintage-style boards bring history, character and craftsmanship to hotels, restaurants and coastal residences.",
    heroImage: "/products/dusty-quiver-bar.jpg",
    readTime: "5 min read",
    softCta: { label: "View Surfboard Collection", href: "/decorative-surfboards" },
    content: [
      {
        heading: "The golden era of surfing",
        body: "The 1950s and 60s were the defining decade of modern surf culture. Long, heavy balsa and fiberglass boards shaped by hand, painted with bold geometric designs — each one a unique object made by craftsmen who understood both the ocean and the art of shaping. The Dusty Quiver collection is built on this heritage.",
      },
      {
        heading: "Why vintage-style boards work in interiors",
        body: "A hand-shaped longboard from the WSH collection carries instant cultural authority. It tells a story — of a specific era, a specific coast, a specific craft tradition. Hotel lobbies, surf restaurants and branded residences that place a 1960s-style board on the wall are placing history on the wall. That's something a catalogue print can never replicate.",
      },
      {
        heading: "Materials and craft",
        body: "Every board in The Dusty Quiver collection is shaped by hand from paulownia wood or EPS foam cores, glassed with fibreglass and finished with hand-painted designs that reference the visual language of 1950s–60s California and Australia surf culture. Period-accurate graphics, muted tonal palettes, hand-lettered text. Each piece takes 3–5 days to complete.",
      },
      {
        heading: "Scale and installation",
        body: "Vintage longboards read best at full scale — 9ft to 11ft. Installed horizontally, they command a wall without cluttering it. A single board in a lobby or restaurant space achieves what a gallery wall of smaller pieces cannot: genuine presence. We advise on placement and can supply custom mounting hardware for permanent installation.",
      },
    ],
    relatedSlugs: ["surfboard-shower-panels", "airbnb-vacation-rental-decor"],
  },
  "airbnb-vacation-rental-decor": {
    category: "Airbnb & Vacation Rental Decor",
    categoryColor: "#7BAEB8",
    title: "Coastal Decor That Gets Your Airbnb Featured — and Booked",
    subtitle: "Superhosts and property managers share what visual elements drive bookings and 5-star reviews.",
    heroImage: "/products/p5.jpg",
    readTime: "6 min read",
    softCta: { label: "Discuss a Custom Project", href: "/contact" },
    content: [
      {
        heading: "The thumbnail problem",
        body: "Your Airbnb listing wins or loses on its cover photo. Guests make initial decisions in under 2 seconds while scrolling. Properties with a single, strong visual element — something that reads as unique and carefully chosen — consistently outperform properties with generic coastal decor.",
      },
      {
        heading: "What handcrafted pieces communicate",
        body: "A handcrafted surfboard panel or ocean chandelier tells a guest three things before they read a word: this host cares about detail, this space is unique, and staying here will be an experience worth sharing. That's the conversion logic that drives bookings.",
      },
      {
        heading: "The review effect",
        body: "Properties with Handycor pieces consistently receive unsolicited mentions in reviews. Guests photograph the pieces and tag the property. The artwork becomes part of the property's social media presence — user-generated content that costs nothing and sells continuously.",
      },
      {
        heading: "Sizing for vacation rentals",
        body: "For single-property hosts, we recommend starting with one statement piece: a decorative surfboard for the main living wall, or a shark chandelier for the dining area. This single investment transforms the listing photography and guest experience. We offer a Superhost consultation service to help you choose the right piece for your space.",
      },
    ],
    relatedSlugs: ["outdoor-shower-ideas", "surfboard-shower-panels"],
  },
  "coastal-hospitality-design": {
    category: "Coastal Hospitality Design",
    categoryColor: "#C4855A",
    title: "Coastal Hospitality Design: Principles Behind the Best Beach Hotels",
    subtitle: "What separates a forgettable beach hotel from an instagrammable destination — materials, texture, light and handcrafted detail.",
    heroImage: "/products/p7.jpg",
    readTime: "8 min read",
    softCta: { label: "Request a B2B Proposal", href: "/contact" },
    content: [
      {
        heading: "The authenticity principle",
        body: "The best coastal hotels feel like they belong to their place. Materials are local or contextual. Art references the specific ocean, culture and landscape — not generic beach imagery. Guests can feel the difference between a hotel that was designed for a coast and one that was designed to look coastal.",
      },
      {
        heading: "Restraint and specificity",
        body: "Coastal design works through restraint. One extraordinary handcrafted piece per zone, surrounded by considered simplicity. A lobby with a single 3m shark chandelier and clean, tonal walls outperforms a lobby stuffed with shells, ropes and generic maritime prints.",
      },
      {
        heading: "Texture over colour",
        body: "The most sophisticated coastal interiors lead with texture, not colour. Raw timber, brushed linen, hand-shaped fibreglass, natural stone. Colour follows — soft, drawn from the natural palette of the specific coast: warm sand, cool water, bleached driftwood.",
      },
      {
        heading: "The handcraft signal",
        body: "Handcrafted objects communicate investment and care in a way that manufactured pieces cannot. Guests intuitively understand the difference. A handcrafted chandelier or hand-painted panel signals that the owners chose this object deliberately — it wasn't specified from a catalogue. That signal builds trust and perceived value.",
      },
      {
        heading: "Working with Handycor on hospitality projects",
        body: "We work from brief through to installation on hospitality projects. Our process: initial consultation, custom concept development, material sign-off, production (4–10 weeks depending on scope), delivery and installation support. We supply full specification sheets for FF&E documentation.",
      },
    ],
    relatedSlugs: ["ocean-lighting-restaurants", "decorative-surfboards-interior"],
  },
};

const allArticles = [
  { slug: "outdoor-shower-ideas", title: "10 Outdoor Shower Ideas for Luxury Hotels & Villas", category: "Outdoor Shower Ideas", image: "/products/p19.jpg" },
  { slug: "surfboard-shower-panels", title: "Surfboard Shower Panels: The Statement Piece for Coastal Properties", category: "Surfboard Shower Panels", image: "/products/custom1.jpg" },
  { slug: "ocean-lighting-restaurants", title: "Ocean Animal Lighting: How Restaurants Create Iconic Interiors", category: "Ocean Lighting for Restaurants", image: "/products/p1.jpg" },
  { slug: "decorative-surfboards-interior", title: "Decorative Surfboards as Wall Art: A Designer's Guide", category: "Decorative Surfboards", image: "/products/p4.jpg" },
  { slug: "airbnb-vacation-rental-decor", title: "Coastal Decor That Gets Your Airbnb Featured — and Booked", category: "Airbnb & Vacation Rental Decor", image: "/products/p5.jpg" },
  { slug: "coastal-hospitality-design", title: "Coastal Hospitality Design: Principles Behind the Best Beach Hotels", category: "Coastal Hospitality Design", image: "/products/p7.jpg" },
];

export default function DesignGuideArticlePage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const article = articles[slug];

  if (!article) {
    return (
      <div style={{ textAlign: "center", padding: "160px 24px" }}>
        <h1 className="font-display" style={{ fontSize: 48, color: "var(--color-text)", marginBottom: 16 }}>Article not found</h1>
        <Link href="/design-guide"><span className="btn-primary">Back to Design Guide</span></Link>
      </div>
    );
  }

  const related = allArticles.filter((a) => article.relatedSlugs.includes(a.slug));

  return (
    <div style={{ backgroundColor: "var(--color-bg)", minHeight: "100vh" }}>
      {/* Back nav */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "120px 24px 0" }}>
        <Link href="/design-guide">
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 500,
              color: "var(--color-muted)",
              cursor: "pointer",
              textDecoration: "none",
              marginBottom: 40,
            }}
          >
            <ArrowLeft size={14} /> Design Guide
          </span>
        </Link>

        {/* Category */}
        <div style={{ marginBottom: 20 }}>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: article.categoryColor,
            }}
          >
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "var(--color-text)",
            lineHeight: 1.15,
            marginBottom: 24,
          }}
        >
          {article.title}
        </h1>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 20,
            fontWeight: 300,
            color: "var(--color-muted)",
            lineHeight: 1.6,
            marginBottom: 16,
          }}
        >
          {article.subtitle}
        </p>

        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "var(--color-muted)", marginBottom: 48 }}>
          {article.readTime}
        </div>
      </div>

      {/* Hero image */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ borderRadius: 20, overflow: "hidden", height: "clamp(280px, 45vw, 560px)" }}>
          <img
            src={article.heroImage}
            alt={article.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
          />
        </div>
      </div>

      {/* Article body */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "64px 24px 0" }}>
        {article.content.map((section, i) => (
          <FadeSection key={i} style={{ marginBottom: 48 }}>
            {section.heading && (
              <h2
                className="font-display"
                style={{
                  fontSize: 28,
                  fontWeight: 400,
                  fontStyle: "italic",
                  color: "var(--color-text)",
                  marginBottom: 16,
                }}
              >
                {section.heading}
              </h2>
            )}
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 17,
                fontWeight: 300,
                color: "var(--color-text)",
                lineHeight: 1.8,
              }}
            >
              {section.body}
            </p>
          </FadeSection>
        ))}

        {/* Soft CTA inline */}
        <FadeSection>
          <div
            style={{
              backgroundColor: "var(--color-bg-white)",
              borderRadius: 16,
              border: "1px solid var(--color-border)",
              padding: "32px 36px",
              marginBottom: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 400,
                color: "var(--color-text)",
              }}
            >
              Interested in this for your project?
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href={article.softCta.href}>
                <span className="btn-secondary" style={{ fontSize: 14, padding: "10px 22px" }}>
                  {article.softCta.label}
                </span>
              </Link>
              <Link href="/contact">
                <span className="btn-primary" style={{ fontSize: 14, padding: "10px 22px" }}>
                  Request a B2B Proposal
                </span>
              </Link>
            </div>
          </div>
        </FadeSection>
      </div>

      {/* Related articles */}
      {related.length > 0 && (
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px 100px" }}>
          <div
            style={{
              borderTop: "1px solid var(--color-border)",
              paddingTop: 64,
              marginBottom: 40,
            }}
          >
            <h3
              className="font-display"
              style={{
                fontSize: 32,
                fontWeight: 400,
                fontStyle: "italic",
                color: "var(--color-text)",
              }}
            >
              Related articles
            </h3>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 28 }}>
            {related.map((rel) => (
              <Link key={rel.slug} href={`/design-guide/${rel.slug}`}>
                <div
                  style={{
                    backgroundColor: "var(--color-bg-white)",
                    borderRadius: 16,
                    overflow: "hidden",
                    border: "1px solid var(--color-border)",
                    cursor: "pointer",
                    transition: "transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.transform = "translateY(0)")}
                >
                  <div style={{ height: 180, overflow: "hidden" }}>
                    <img src={rel.image} alt={rel.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: "20px 24px 24px" }}>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-ocean)", marginBottom: 8 }}>
                      {rel.category}
                    </div>
                    <div
                      className="font-display"
                      style={{ fontSize: 18, fontWeight: 400, fontStyle: "italic", color: "var(--color-text)", lineHeight: 1.3, marginBottom: 12 }}
                    >
                      {rel.title}
                    </div>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, color: "var(--color-text)" }}>
                      Read Article <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
