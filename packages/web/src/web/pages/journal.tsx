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

const articles = [
  {
    slug: "why-guests-photograph-hotel-interiors",
    title: "Why guests photograph certain hotel interiors and not others",
    excerpt: "The psychology of shareable design — what separates rooms that get posted from rooms that get forgotten.",
    image: "/journal/journal-photography.png",
    readTime: "5 min read",
    tag: "Hospitality Design",
    tagColor: "#7BAEB8",
  },
  {
    slug: "the-one-piece-theory",
    title: "The one-piece theory: why a single statement object outperforms a decorated room",
    excerpt: "More décor is not more impact. The case for restraint — and why one handcrafted piece does what twenty accessories cannot.",
    image: "/journal/journal-one-piece.png",
    readTime: "6 min read",
    tag: "Design Thinking",
    tagColor: "#C4855A",
  },
  {
    slug: "surf-culture-modern-hospitality",
    title: "What surf culture of the 1950s–60s tells us about modern hospitality design",
    excerpt: "Freedom, craft, community, impermanence. Why the original surf aesthetic still sets the benchmark for coastal hospitality.",
    image: "/journal/journal-surf-culture.png",
    readTime: "7 min read",
    tag: "Culture & History",
    tagColor: "#7A9E87",
  },
];

export default function JournalPage() {
  return (
    <>
      <SEO
        title="Journal — Handycor | Coastal Hospitality Design"
        description="Essays on coastal hospitality design, the psychology of memorable interiors, and the craft objects that define a place."
        canonical="https://probing-salute424.runable.site/journal"
      />

      {/* Hero */}
      <section style={{
        paddingTop: 140,
        paddingBottom: 80,
        paddingLeft: 24,
        paddingRight: 24,
        backgroundColor: "#FAF7F1",
        maxWidth: 900,
        margin: "0 auto",
      }}>
        <FadeSection>
          <div style={{
            display: "inline-block",
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#C4855A",
            marginBottom: 20,
          }}>
            Journal
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 700,
            color: "#1C1A16",
            lineHeight: 1.15,
            marginBottom: 24,
            maxWidth: 680,
          }}>
            On design, craft,<br />and the places people remember.
          </h1>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 17,
            color: "#6D6A64",
            lineHeight: 1.7,
            maxWidth: 560,
            fontWeight: 300,
          }}>
            Essays from the intersection of coastal culture, hospitality design,
            and the handcrafted objects that define a space.
          </p>
        </FadeSection>
      </section>

      {/* Divider */}
      <div style={{ borderTop: "1px solid #E5DED2", maxWidth: 900, margin: "0 auto", marginLeft: 24, marginRight: 24 }} />

      {/* Articles */}
      <section style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "0 24px 120px",
      }}>
        {articles.map((article, i) => (
          <FadeSection key={article.slug} style={{ borderBottom: "1px solid #E5DED2" }}>
            <Link href={`/journal/${article.slug}`}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: i % 2 === 0 ? "1fr 380px" : "380px 1fr",
                  gap: 0,
                  cursor: "pointer",
                  minHeight: 320,
                }}
                className="journal-card"
              >
                {/* Text side */}
                <div
                  style={{
                    padding: "56px 48px 56px 0",
                    order: i % 2 === 0 ? 0 : 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                  className="journal-card-text"
                >
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: article.tagColor,
                    marginBottom: 16,
                  }}>
                    {article.tag}
                  </div>
                  <h2 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(22px, 2.5vw, 30px)",
                    fontWeight: 700,
                    color: "#1C1A16",
                    lineHeight: 1.25,
                    marginBottom: 16,
                  }}>
                    {article.title}
                  </h2>
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 15,
                    color: "#6D6A64",
                    lineHeight: 1.7,
                    fontWeight: 300,
                    marginBottom: 28,
                  }}>
                    {article.excerpt}
                  </p>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    color: "#C4855A",
                    fontWeight: 500,
                  }}>
                    <span>Read essay</span>
                    <ArrowRight size={14} />
                    <span style={{ color: "#B0A89A", marginLeft: 8 }}>{article.readTime}</span>
                  </div>
                </div>

                {/* Image side */}
                <div
                  style={{
                    overflow: "hidden",
                    order: i % 2 === 0 ? 1 : 0,
                  }}
                  className="journal-card-img"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.5s ease",
                    }}
                    className="journal-img"
                  />
                </div>
              </div>
            </Link>
          </FadeSection>
        ))}
      </section>

      <style>{`
        .journal-card:hover .journal-img {
          transform: scale(1.04);
        }
        @media (max-width: 768px) {
          .journal-card {
            grid-template-columns: 1fr !important;
          }
          .journal-card-text {
            padding: 40px 0 24px !important;
            order: 1 !important;
          }
          .journal-card-img {
            height: 240px;
            order: 0 !important;
          }
        }
      `}</style>
    </>
  );
}
