import { useState } from "react";
import { CheckCircle2, Upload } from "lucide-react";
import SEO from "../components/SEO";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    country: "",
    projectType: "",
    productInterest: "",
    message: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed');
      setSubmitted(true);
    } catch {
      alert('Something went wrong. Please email us directly at info@handycor.store');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ backgroundColor: "#FAF7F1", minHeight: "100vh", paddingTop: 100 }}>
      <SEO
        title="Contact Handycor — B2B Proposals & Custom Orders"
        description="Request a B2B proposal for custom coastal decor, ocean lighting or surfboard shower panels. We ship internationally and work with hotels, restaurants and properties."
        canonical="https://probing-salute424.runable.site/contact"
      />
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "60px 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#B8754D", marginBottom: 16 }}>
            B2B Inquiry
          </div>
          <h1 className="font-display" style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 500, color: "#1F1F1F", marginBottom: 16 }}>
            Tell us about your project
          </h1>
          <p style={{ fontSize: 17, color: "#6D6A64", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
            Share a few details about your property, space or idea. We will review your request and suggest the best product line, design direction and proposal format.
          </p>
        </div>

        {submitted ? (
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E5DED2",
              borderRadius: 20,
              padding: "60px 40px",
              textAlign: "center",
              maxWidth: 520,
              margin: "0 auto",
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                backgroundColor: "rgba(184,117,77,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px",
              }}
            >
              <CheckCircle2 size={28} style={{ color: "#B8754D" }} />
            </div>
            <h2 className="font-display" style={{ fontSize: 28, fontWeight: 600, color: "#1F1F1F", marginBottom: 12 }}>
              Thank you!
            </h2>
            <p style={{ fontSize: 16, color: "#6D6A64", lineHeight: 1.7 }}>
              We've received your request. We'll review your project details and get back to you with a proposal direction shortly.
            </p>
          </div>
        ) : (
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E5DED2",
              borderRadius: 20,
              padding: "48px 40px",
            }}
          >
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }} className="form-grid">
                {/* Name */}
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#1F1F1F", marginBottom: 8 }}>
                    Name *
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </div>

                {/* Company */}
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#1F1F1F", marginBottom: 8 }}>
                    Company / Property Name
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Hotel, café, rental name..."
                  />
                </div>

                {/* Email */}
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#1F1F1F", marginBottom: 8 }}>
                    Email *
                  </label>
                  <input
                    className="form-input"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                {/* Country */}
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#1F1F1F", marginBottom: 8 }}>
                    Country / City
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    placeholder="e.g. Malibu, USA"
                  />
                </div>

                {/* Project Type */}
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#1F1F1F", marginBottom: 8 }}>
                    Project Type
                  </label>
                  <select className="form-input" name="projectType" value={form.projectType} onChange={handleChange}>
                    <option value="">Select project type...</option>
                    <option>Hotel / Resort</option>
                    <option>Vacation Rental / Airbnb</option>
                    <option>Restaurant / Café</option>
                    <option>Interior Design Project</option>
                    <option>Retail / Surf Shop</option>
                    <option>Private Property</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Product Interest */}
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#1F1F1F", marginBottom: 8 }}>
                    Product Interest
                  </label>
                  <select className="form-input" name="productInterest" value={form.productInterest} onChange={handleChange}>
                    <option value="">Select product...</option>
                    <option>Surfboard Shower Panels</option>
                    <option>Ocean Animal Lighting</option>
                    <option>Decorative Surfboards</option>
                    <option>Custom Set</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#1F1F1F", marginBottom: 8 }}>
                  Message
                </label>
                <textarea
                  className="form-input"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your space, location and idea. What atmosphere are you trying to create?"
                  style={{ resize: "vertical" }}
                />
              </div>

              {/* File upload */}
              <div style={{ marginBottom: 32 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#1F1F1F", marginBottom: 8 }}>
                  Upload photos / plans / references
                </label>
                <div
                  style={{
                    border: "1.5px dashed #E5DED2",
                    borderRadius: 10,
                    padding: "28px 20px",
                    textAlign: "center",
                    cursor: "pointer",
                    backgroundColor: "#FAF7F1",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#B8754D")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#E5DED2")}
                >
                  <Upload size={22} style={{ color: "#6D6A64", marginBottom: 8 }} />
                  <p style={{ fontSize: 14, color: "#6D6A64" }}>
                    Drag & drop files here, or <span style={{ color: "#B8754D", fontWeight: 500 }}>browse</span>
                  </p>
                  <p style={{ fontSize: 12, color: "#a09d97", marginTop: 4 }}>
                    Photos, floor plans, inspiration images — any format welcome
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{
                  width: "100%",
                  fontSize: 16,
                  padding: "16px 32px",
                  opacity: loading ? 0.75 : 1,
                  cursor: loading ? "not-allowed" : "pointer",
                }}
                disabled={loading}
              >
                {loading ? "Sending..." : "Request a B2B Proposal"}
              </button>
            </form>
          </div>
        )}

        {/* Trust signals */}
        <div
          style={{
            display: "flex",
            gap: 32,
            justifyContent: "center",
            flexWrap: "wrap",
            marginTop: 48,
          }}
        >
          {[
            { icon: "🇺🇦", label: "Handmade in Ukraine" },
            { icon: "✈️", label: "Shipped Internationally" },
            { icon: "🎨", label: "Custom Projects Welcome" },
          ].map((t) => (
            <div key={t.label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#6D6A64" }}>
              <span style={{ fontSize: 18 }}>{t.icon}</span>
              {t.label}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
