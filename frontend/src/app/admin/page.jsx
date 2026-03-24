"use client";
import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API}/analytics`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => { if (d.success) setAnalytics(d.data); })
      .finally(() => setLoading(false));
  }, []);

  const cards = analytics
    ? [
        { label: "Total Hospitals", value: analytics.totalHospitals, icon: "🏥", color: "#3b82f6" },
        { label: "Total Doctors", value: analytics.totalDoctors, icon: "👨‍⚕️", color: "#6366f1" },
        { label: "Registered Users", value: analytics.totalUsers, icon: "👥", color: "#10b981" },
        { label: "Blog Posts", value: analytics.totalBlogs, icon: "📝", color: "#f59e0b" },
        { label: "Total Reviews", value: analytics.totalReviews, icon: "⭐", color: "#ec4899" },
      ]
    : [];

  return (
    <div className="dashboard">
      <h1 className="page-title">📊 Analytics Overview</h1>
      {loading ? (
        <p className="loading">Loading analytics...</p>
      ) : (
        <>
          <div className="stat-grid">
            {cards.map((card) => (
              <div key={card.label} className="stat-card" style={{ "--accent": card.color }}>
                <div className="stat-icon">{card.icon}</div>
                <div className="stat-value">{card.value}</div>
                <div className="stat-label">{card.label}</div>
              </div>
            ))}
          </div>
          {analytics?.recentHospitals?.length > 0 && (
            <div className="recent-section">
              <h2>Recently Added Hospitals</h2>
              <table className="data-table">
                <thead>
                  <tr><th>Name</th><th>City</th><th>Rating</th><th>Added</th></tr>
                </thead>
                <tbody>
                  {analytics.recentHospitals.map((h) => (
                    <tr key={h.id}>
                      <td>{h.name}</td>
                      <td>{h.city}</td>
                      <td>⭐ {h.rating}</td>
                      <td>{new Date(h.createdAt).toLocaleDateString("en-IN")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <style jsx>{`
        .dashboard { color: #e2e8f0; }
        .page-title { font-size: 1.6rem; font-weight: 700; margin-bottom: 2rem; color: #fff; }
        .loading { color: #64748b; }
        .stat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1.25rem; margin-bottom: 2.5rem; }
        .stat-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          padding: 1.5rem;
          border-top: 3px solid var(--accent);
          transition: transform 0.2s;
        }
        .stat-card:hover { transform: translateY(-4px); }
        .stat-icon { font-size: 1.8rem; margin-bottom: 0.75rem; }
        .stat-value { font-size: 2rem; font-weight: 800; color: var(--accent); }
        .stat-label { font-size: 0.85rem; color: #64748b; margin-top: 0.25rem; }
        .recent-section h2 { font-size: 1.1rem; font-weight: 600; color: #94a3b8; margin-bottom: 1rem; }
        .data-table { width: 100%; border-collapse: collapse; background: rgba(255,255,255,0.03); border-radius: 12px; overflow: hidden; }
        .data-table th { background: rgba(255,255,255,0.05); color: #64748b; text-align: left; padding: 0.75rem 1rem; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; }
        .data-table td { padding: 0.85rem 1rem; color: #e2e8f0; border-bottom: 1px solid rgba(255,255,255,0.04); font-size: 0.9rem; }
        .data-table tr:last-child td { border-bottom: none; }
      `}</style>
    </div>
  );
}
