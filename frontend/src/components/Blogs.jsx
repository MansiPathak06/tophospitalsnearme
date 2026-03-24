"use client";
import Link from "next/link";

const blogs = [
  {
    id: 1,
    category: "Heart Health",
    categoryColor: "#ef4444",
    categoryBg: "#fef2f2",
    title: "10 Warning Signs You Should Never Ignore About Your Heart",
    excerpt: "Chest tightness, shortness of breath, or unusual fatigue — learn which symptoms demand immediate medical attention and when to rush to the ER.",
    author: "Dr. Rajan Mehta",
    authorInitials: "RM",
    authorBg: "#0F5C5C",
    date: "Mar 18, 2026",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: 2,
    category: "Neurology",
    categoryColor: "#7c3aed",
    categoryBg: "#f5f3ff",
    title: "Understanding Migraines: Causes, Triggers & Modern Treatments",
    excerpt: "A deep dive into why migraines happen and how neurologists are helping patients find lasting relief with new-generation therapies.",
    author: "Dr. Sneha Kapoor",
    authorInitials: "SK",
    authorBg: "#7c3aed",
    date: "Mar 12, 2026",
    readTime: "7 min read",
    featured: false,
  },
  {
    id: 3,
    category: "Orthopaedics",
    categoryColor: "#0e7490",
    categoryBg: "#ecfeff",
    title: "Knee Replacement: What to Expect Before, During & After Surgery",
    excerpt: "From pre-op tests to post-surgical physiotherapy, a complete patient guide to knee replacement recovery at top Moradabad hospitals.",
    author: "Dr. Arjun Tiwari",
    authorInitials: "AT",
    authorBg: "#0e7490",
    date: "Mar 6, 2026",
    readTime: "6 min read",
    featured: false,
  },
  {
    id: 4,
    category: "Nutrition",
    categoryColor: "#d97706",
    categoryBg: "#fffbeb",
    title: "The Diabetic Diet: Foods That Help Control Blood Sugar Naturally",
    excerpt: "Endocrinologists share their top food recommendations and simple meal-planning strategies to keep blood glucose levels in a healthy range.",
    author: "Dr. Kavya Sinha",
    authorInitials: "KS",
    authorBg: "#d97706",
    date: "Feb 28, 2026",
    readTime: "4 min read",
    featured: false,
  },
];

const FeaturedBlog = ({ blog }) => (
  <div style={{
    background: "#0F5C5C",
    borderRadius: 20,
    padding: "40px",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    minHeight: 340,
  }}>
    {/* BG decoration */}
    <div style={{
      position: "absolute", top: -40, right: -40,
      width: 220, height: 220, borderRadius: "50%",
      background: "rgba(255,255,255,0.05)",
      pointerEvents: "none",
    }} />
    <div style={{
      position: "absolute", top: 30, right: 60,
      width: 100, height: 100, borderRadius: "50%",
      background: "rgba(255,255,255,0.04)",
    }} />

    <span style={{
      display: "inline-block",
      background: blog.categoryBg, color: blog.categoryColor,
      fontSize: 11, fontWeight: 700, padding: "4px 12px",
      borderRadius: 999, marginBottom: 16, width: "fit-content",
    }}>
      {blog.category}
    </span>

    <h3 style={{ color: "#fff", fontSize: 22, fontWeight: 800, lineHeight: 1.35, marginBottom: 14 }}>
      {blog.title}
    </h3>

    <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, lineHeight: 1.65, marginBottom: 24 }}>
      {blog.excerpt}
    </p>

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: "50%",
          background: "rgba(255,255,255,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", fontWeight: 700, fontSize: 12,
        }}>
          {blog.authorInitials}
        </div>
        <div>
          <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{blog.author}</div>
          <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 11 }}>{blog.date} · {blog.readTime}</div>
        </div>
      </div>
      <Link href={`/blogs/${blog.id}`} style={{
        background: "#fff", color: "#0F5C5C",
        fontSize: 13, fontWeight: 700,
        padding: "10px 20px", borderRadius: 10,
        textDecoration: "none", whiteSpace: "nowrap",
      }}>
        Read →
      </Link>
    </div>
  </div>
);

const BlogCard = ({ blog }) => (
  <div style={{
    background: "#fff",
    borderRadius: 16,
    border: "1.5px solid #e6f4f4",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.2s, box-shadow 0.2s",
  }}
    className="blog-card"
  >
    {/* Top accent bar */}
    <div style={{ height: 4, background: blog.categoryColor }} />

    <div style={{ padding: "20px 20px 18px", display: "flex", flexDirection: "column", flex: 1 }}>
      <span style={{
        display: "inline-block",
        background: blog.categoryBg, color: blog.categoryColor,
        fontSize: 10, fontWeight: 700, padding: "3px 10px",
        borderRadius: 999, marginBottom: 12, width: "fit-content",
        letterSpacing: "0.04em",
      }}>
        {blog.category}
      </span>

      <h3 style={{ color: "#0a3d3d", fontSize: 15, fontWeight: 700, lineHeight: 1.4, marginBottom: 10 }}>
        {blog.title}
      </h3>

      <p style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.6, marginBottom: 16, flex: 1 }}>
        {blog.excerpt}
      </p>

      <div style={{ borderTop: "1px solid #f3f4f6", paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 30, height: 30, borderRadius: "50%",
            background: blog.authorBg,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 700, fontSize: 11,
          }}>
            {blog.authorInitials}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{blog.author}</div>
            <div style={{ fontSize: 10, color: "#9ca3af" }}>{blog.date} · {blog.readTime}</div>
          </div>
        </div>
        <Link href={`/blogs/${blog.id}`} style={{
          color: "#0F5C5C", fontSize: 12, fontWeight: 700, textDecoration: "none",
        }}>
          Read →
        </Link>
      </div>
    </div>
  </div>
);

export default function Blogs() {
  const [featured, ...rest] = blogs;

  return (
    <section style={{ background: "#f4fafa", padding: "80px 24px" }}>
      <style>{`
        .blog-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 32px rgba(15,92,92,0.12);
          border-color: #0F5C5C !important;
        }
        @media (max-width: 900px) {
          .blogs-layout { grid-template-columns: 1fr !important; }
          .blogs-right { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 580px) {
          .blogs-right { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
          <div>
            <p style={{ color: "#0F5C5C", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 8 }}>
              Health Reads
            </p>
            <h2 style={{ color: "#0a3d3d", fontSize: 34, fontWeight: 800, margin: 0, lineHeight: 1.2 }}>
              From Our Medical Blog
            </h2>
          </div>
          <Link href="/blogs" style={{
            color: "#0F5C5C", fontSize: 14, fontWeight: 700,
            textDecoration: "none", display: "flex", alignItems: "center", gap: 4,
            border: "1.5px solid #0F5C5C", padding: "10px 22px", borderRadius: 10,
            whiteSpace: "nowrap",
          }}>
            View All Posts →
          </Link>
        </div>

        {/* Layout: featured left + 3 cards right */}
        <div className="blogs-layout" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <FeaturedBlog blog={featured} />
          <div className="blogs-right" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {rest.map((b) => <BlogCard key={b.id} blog={b} />)}
          </div>
        </div>
      </div>
    </section>
  );
}