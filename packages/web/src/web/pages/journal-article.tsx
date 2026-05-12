import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useFadeIn } from "../hooks/useFadeIn";
import SEO from "../components/SEO";

function FadeSection({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="fade-in" style={style}>
      {children}
    </div>
  );
}

const articles: Record<string, {
  tag: string;
  tagColor: string;
  title: string;
  subtitle: string;
  heroImage: string;
  readTime: string;
  date: string;
  softCta: { label: string; href: string };
  content: { heading?: string; body: string }[];
  prevSlug?: string;
  nextSlug?: string;
}> = {
  "why-guests-photograph-hotel-interiors": {
    tag: "Hospitality Design",
    tagColor: "#7BAEB8",
    title: "Why guests photograph certain hotel interiors and not others",
    subtitle: "The psychology of shareable design — what separates rooms that get posted from rooms that get forgotten.",
    heroImage: "/journal/journal-photography.png",
    readTime: "5 min read",
    date: "May 2025",
    softCta: { label: "Explore our collections", href: "/our-work" },
    content: [
      {
        heading: undefined,
        body: "You've seen it happen. A guest walks into a room, puts down their bag, and immediately reaches for their phone. Not to check messages — to photograph the space. The same traveller in the previous three hotels didn't do this. What changed?",
      },
      {
        heading: "It isn't about luxury",
        body: "The rooms guests photograph most are rarely the most expensive. They are the most specific. A $180 guesthouse with a single vintage longboard above the bed and hand-thrown ceramic mugs gets more Instagram appearances than a $600 business hotel with generic 'coastal' art prints from a contract furnishing catalogue. Guests photograph what feels made. What feels found. What feels like it couldn't exist anywhere else.",
      },
      {
        heading: "The threshold of noticeability",
        body: "Interior design researchers talk about the 'threshold of noticeability' — the point at which a space registers as consciously beautiful rather than merely comfortable. Most hotel rooms never cross this threshold. They are pleasant, functional, forgettable. The threshold is crossed when there is at least one element that creates genuine surprise. Not shock — surprise. Something that makes a guest pause and look twice.",
      },
      {
        heading: "The role of the handcrafted object",
        body: "Mass-produced objects, however tasteful, do not create this pause. Guests have an unconscious sensitivity to production — they can feel the difference between something made by a person and something made by a machine, even if they cannot articulate it. A hand-painted surfboard with visible brushwork, a welded ocean animal lamp with its own particular proportions, a ceramic piece with an irregular glaze: these objects carry the trace of their making. That trace is what guests want to share.",
      },
      {
        heading: "Composition, not accumulation",
        body: "The rooms that generate the most shares are compositionally strong. They don't have more objects — they have better relationships between objects. One extraordinary piece, placed with intention, against a restrained background, is photographable. The same room filled with ten medium-quality coastal accessories is not. The instinct to add more when a room feels incomplete is almost always wrong. The solution is one better piece, not more pieces.",
      },
      {
        heading: "What this means for your property",
        body: "If you want guests to photograph your interiors, the question is not 'how do we decorate?' but 'what is the one thing about this room that is genuinely worth photographing?' Answer that question honestly, invest in it, and remove the visual noise around it. The photography will follow.",
      },
    ],
    nextSlug: "the-one-piece-theory",
  },
  "the-one-piece-theory": {
    tag: "Design Thinking",
    tagColor: "#C4855A",
    title: "The one-piece theory: why a single statement object outperforms a decorated room",
    subtitle: "More décor is not more impact. The case for restraint — and why one handcrafted piece does what twenty accessories cannot.",
    heroImage: "/journal/journal-one-piece.png",
    readTime: "6 min read",
    date: "May 2025",
    softCta: { label: "View shower panel collection", href: "/shower-panels" },
    content: [
      {
        heading: undefined,
        body: "There is a persistent belief in interior design — particularly in hospitality — that a fully dressed room is a finished room. That empty wall space is a problem to be solved. That accessories create warmth. This belief produces most of the forgettable interiors in the world.",
      },
      {
        heading: "The decorated room vs. the designed room",
        body: "A decorated room is one where objects have been accumulated. A designed room is one where relationships between objects have been considered. In a decorated room, you notice the objects individually. In a designed room, you notice the space. The distinction sounds subtle. The experience is not.",
      },
      {
        heading: "Why the single object works",
        body: "When one object is given sufficient visual weight — through scale, craft, placement, or rarity — it draws the eye, anchors the composition, and makes everything else in the room feel intentional by contrast. It creates what designers call a 'hierarchy of attention.' Guests understand intuitively that they are meant to look here first. That clarity is experienced as calm.",
      },
      {
        heading: "The amplification effect",
        body: "A statement piece amplifies everything around it. A handcrafted surfboard panel against a plastered white wall makes the wall look better. A sculptural ocean lighting piece above a simple timber table makes the table look better. The object radiates quality outward. Fifteen medium-quality accessories do the opposite — they average down.",
      },
      {
        heading: "The economics of restraint",
        body: "One exceptional handcrafted piece typically costs less than the accumulated total of the accessories it should replace. A custom surfboard panel at €800–€1,200 replaces what might be €2,000 worth of contract furnishing catalogues and framed prints — while delivering ten times the visual impact and a completely different guest experience. Restraint is not a compromise. It is almost always the better investment.",
      },
      {
        heading: "Where to apply the theory",
        body: "Start with the first surface a guest sees on entry. The wall they face when they walk in, or the view from the bed. One piece here — something with genuine craft and scale — changes the entire register of the room. Everything else can be simple. Everything else should be simple.",
      },
    ],
    prevSlug: "why-guests-photograph-hotel-interiors",
    nextSlug: "surf-culture-modern-hospitality",
  },
  "surf-culture-modern-hospitality": {
    tag: "Culture & History",
    tagColor: "#7A9E87",
    title: "What surf culture of the 1950s–60s tells us about modern hospitality design",
    subtitle: "Freedom, craft, community, impermanence. Why the original surf aesthetic still sets the benchmark for coastal hospitality.",
    heroImage: "/journal/journal-surf-culture.png",
    readTime: "7 min read",
    date: "May 2025",
    softCta: { label: "Explore decorative surfboards", href: "/decorative-surfboards" },
    content: [
      {
        heading: undefined,
        body: "Before surf culture became a brand category, it was a way of being. The early surf communities of Malibu, Waikiki and the Gold Coast weren't designing an aesthetic — they were living one. What emerged, without intention, was one of the most coherent visual and experiential languages in 20th century culture. And it still hasn't been bettered.",
      },
      {
        heading: "The original values",
        body: "The early surf culture was built on four values that modern hospitality design aspires to and rarely achieves: freedom (from schedule, convention, obligation), craft (boards were shaped by hand, relationships were genuine), community (the lineup had its own social order, unhurried and unselfconscious), and impermanence (the wave ends, the session ends, you come back tomorrow). These are exactly the values that guests now seek in a hospitality experience.",
      },
      {
        heading: "Why the aesthetic worked",
        body: "The surf aesthetic of the 1950s–60s was not designed — it was accumulated. Sun-bleached timber, wax-rubbed boards, salt-worn canvas, hand-painted images of waves and fish. Nothing matched, and nothing needed to. The coherence came from the lifestyle, not from a design brief. This is what contemporary coastal hospitality tries to replicate and almost always fails at: you cannot manufacture the feeling of accumulation. You can only curate towards it.",
      },
      {
        heading: "The craft object as cultural anchor",
        body: "In the original surf world, the board was not décor. It was a tool, a practice object, an extension of the person who shaped and rode it. When vintage boards appear in contemporary hospitality spaces — properly chosen, properly placed — they carry this meaning with them. They don't just look like surf culture. They are surf culture, in object form. The guest who has never surfed still feels this, even if they can't name what they're feeling.",
      },
      {
        heading: "What modern hospitality design gets wrong",
        body: "It confuses surf culture's surface (the colour palette, the fonts, the wave motif on the towels) with its substance (the values, the craft, the genuine objects). A boutique hotel can have the full coastal palette — salt white, sand, ocean blue, bleached timber — and still feel completely hollow if everything in it is contract-sourced. The palette is not the point. The objects are the point.",
      },
      {
        heading: "The operating principle",
        body: "Design for the spirit, not the style. Ask what the 1960s surfer actually valued — freedom from excess, objects that earned their place, time that wasn't scheduled — and let those values make decisions. Remove things. Choose things that have been made by someone. Choose things with a history or a particular character. The result will look coastal in the best sense: unforced, specific, genuinely somewhere.",
      },
    ],
    prevSlug: "the-one-piece-theory",
  },
};

const articleList = [
  { slug: "why-guests-photograph-hotel-interiors", title: "Why guests photograph certain hotel interiors and not others" },
  { slug: "the-one-piece-theory", title: "The one-piece theory: why a single statement object outperforms a decorated room" },
  { slug: "surf-culture-modern-hospitality", title: "What surf culture of the 1950s–60s tells us about modern hospitality design" },
];

export default function JournalArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles[slug || ""];

  if (!article) {
    return (
      <div style={{ textAlign: "center", padding: "160px 24px", backgroundColor: "#FAF7F1" }}>
        <h1 className="font-display" style={{ fontSize: 48, color: "#1F1F1F", marginBottom: 16 }}>404</h1>
        <p style={{ color: "#6D6A64", marginBottom: 24 }}>Essay not found.</p>
        <Link href="/journal"><a className="btn-primary">Back to Journal</a></Link>
      </div>
    );
  }

  const prevArticle = article.prevSlug ? articleList.find(a => a.slug === article.prevSlug) : null;
  const nextArticle = article.nextSlug ? articleList.find(a => a.slug === article.nextSlug) : null;

  return (
    <>
      <SEO
        title={`${article.title} — Handycor Journal`}
        description={article.subtitle}
        canonical={`https://probing-salute424.runable.site/journal/${slug}`}
        ogImage={`https://probing-salute424.runable.site${article.heroImage}`}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.title,
        "description": article.subtitle,
        "image": `https://probing-salute424.runable.site${article.heroImage}`,
        "author": {
          "@type": "Person",
          "name": "Igor Bilous",
          "url": "https://probing-salute424.runable.site"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Handycor",
          "url": "https://probing-salute424.runable.site"
        },
        "datePublished": "2025-05-01",
        "mainEntityOfPage": `https://probing-salute424.runable.site/journal/${slug}`
      })}} />

      {/* Back nav */}
      <div style={{ paddingTop: 100, maxWidth: 780, margin: "0 auto", padding: "100px 24px 0" }}>
        <Link href="/journal">
          <a style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            color: "#B0A89A",
            textDecoration: "none",
            transition: "color 0.2s",
          }}
            onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "#6D6A64")}
            onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "#B0A89A")}
          >
            <ArrowLeft size={14} />
            Journal
          </a>
        </Link>
      </div>

      {/* Hero */}
      <section style={{ maxWidth: 780, margin: "0 auto", padding: "40px 24px 0" }}>
        <FadeSection>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: article.tagColor,
            marginBottom: 20,
          }}>
            {article.tag}
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 700,
            color: "#1C1A16",
            lineHeight: 1.2,
            marginBottom: 20,
          }}>
            {article.title}
          </h1>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            color: "#6D6A64",
            lineHeight: 1.65,
            fontWeight: 300,
            marginBottom: 8,
          }}>
            {article.subtitle}
          </p>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginTop: 20,
            marginBottom: 40,
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            color: "#B0A89A",
          }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#E5DED2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 600,
              fontSize: 12,
              color: "#7A6F63",
              flexShrink: 0,
            }}>IB</div>
            <div>
              <span style={{ color: "#4A4740", fontWeight: 500 }}>Igor Bilous</span>
              <span style={{ margin: "0 8px" }}>·</span>
              <span>{article.date}</span>
              <span style={{ margin: "0 8px" }}>·</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </FadeSection>

        {/* Hero image */}
        <FadeSection>
          <div style={{
            borderRadius: 4,
            overflow: "hidden",
            marginBottom: 60,
            aspectRatio: "3/2",
          }}>
            <img
              src={article.heroImage}
              alt={article.title}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
        </FadeSection>
      </section>

      {/* Body */}
      <section style={{ maxWidth: 680, margin: "0 auto", padding: "0 24px" }}>
        {article.content.map((block, i) => (
          <FadeSection key={i} style={{ marginBottom: 40 }}>
            {block.heading && (
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(20px, 2.5vw, 26px)",
                fontWeight: 700,
                color: "#1C1A16",
                lineHeight: 1.3,
                marginBottom: 14,
              }}>
                {block.heading}
              </h2>
            )}
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 17,
              color: "#4A4740",
              lineHeight: 1.8,
              fontWeight: 300,
            }}>
              {block.body}
            </p>
          </FadeSection>
        ))}

        {/* Soft CTA */}
        <FadeSection>
          <div style={{
            borderTop: "1px solid #E5DED2",
            borderBottom: "1px solid #E5DED2",
            padding: "36px 0",
            marginTop: 16,
            marginBottom: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
          }}>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 15,
              color: "#6D6A64",
              fontWeight: 300,
              margin: 0,
              maxWidth: 380,
            }}>
              Interested in bringing this thinking to your property?
            </p>
            <Link href={article.softCta.href}>
              <a style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: "#C4855A",
                textDecoration: "none",
              }}>
                {article.softCta.label}
                <ArrowRight size={14} />
              </a>
            </Link>
          </div>
        </FadeSection>
      </section>

      {/* Prev / Next navigation */}
      {(prevArticle || nextArticle) && (
        <section style={{
          maxWidth: 780,
          margin: "0 auto",
          padding: "0 24px 100px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
        }}
          className="journal-nav"
        >
          {prevArticle ? (
            <FadeSection>
              <Link href={`/journal/${prevArticle.slug}`}>
                <a style={{ textDecoration: "none", display: "block" }}>
                  <div
                    style={{
                      padding: "28px 24px",
                      border: "1px solid #E5DED2",
                      borderRadius: 4,
                      cursor: "pointer",
                      transition: "border-color 0.2s, background 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "#C4855A";
                      el.style.background = "#FEFCF9";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "#E5DED2";
                      el.style.background = "transparent";
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12, color: "#B0A89A", fontSize: 12, fontFamily: "'Inter', sans-serif" }}>
                      <ArrowLeft size={12} />
                      Previous
                    </div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: "#1C1A16", lineHeight: 1.3 }}>
                      {prevArticle.title}
                    </div>
                  </div>
                </a>
              </Link>
            </FadeSection>
          ) : <div />}

          {nextArticle ? (
            <FadeSection>
              <Link href={`/journal/${nextArticle.slug}`}>
                <a style={{ textDecoration: "none", display: "block" }}>
                  <div
                    style={{
                      padding: "28px 24px",
                      border: "1px solid #E5DED2",
                      borderRadius: 4,
                      cursor: "pointer",
                      transition: "border-color 0.2s, background 0.2s",
                      textAlign: "right",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "#C4855A";
                      el.style.background = "#FEFCF9";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "#E5DED2";
                      el.style.background = "transparent";
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, marginBottom: 12, color: "#B0A89A", fontSize: 12, fontFamily: "'Inter', sans-serif" }}>
                      Next
                      <ArrowRight size={12} />
                    </div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: "#1C1A16", lineHeight: 1.3 }}>
                      {nextArticle.title}
                    </div>
                  </div>
                </a>
              </Link>
            </FadeSection>
          ) : <div />}
        </section>
      )}

      <style>{`
        @media (max-width: 600px) {
          .journal-nav {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
