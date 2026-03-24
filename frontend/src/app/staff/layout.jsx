"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function StaffLayout({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("hospitals");

  useEffect(() => {
    const stored = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!stored || !token) { router.push("/login"); return; }
    const parsed = JSON.parse(stored);
    if (!["admin", "staff"].includes(parsed.role)) { router.push("/login"); return; }
    setUser(parsed);
  }, [router]);

  const logout = () => { localStorage.clear(); router.push("/login"); };

  const navItems = [
    { id: "hospitals", label: "🏥 Add Hospital", href: "/staff/hospitals" },
    { id: "doctors", label: "👨‍⚕️ Add Doctor", href: "/staff/doctors" },
  ];

  if (!user) return null;

  return (
    <div className="staff-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span>🏥</span>
          <span>Staff Portal</span>
        </div>
        <div className="role-badge">Staff Access</div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <a key={item.id} href={item.href}
              className={`nav-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="sidebar-footer">
          <p className="user-info">{user.name}</p>
          <span className="role-tag">{user.role}</span>
          <button onClick={logout} className="logout-btn">🚪 Logout</button>
        </div>
      </aside>
      <main className="staff-main">{children}</main>
      <style jsx>{`
        .staff-shell { display: flex; min-height: 100vh; font-family: 'Inter', sans-serif; background: #0f172a; }
        .sidebar { width: 220px; background: #1a2744; border-right: 1px solid rgba(255,255,255,0.05); display: flex; flex-direction: column; padding: 1.5rem 0; flex-shrink: 0; }
        .sidebar-brand { display: flex; align-items: center; gap: 0.75rem; padding: 0 1.5rem 1rem; color: #fff; font-size: 1rem; font-weight: 700; }
        .role-badge { margin: 0 1.5rem 1rem; background: rgba(16,185,129,0.15); color: #34d399; border: 1px solid rgba(16,185,129,0.25); border-radius: 6px; padding: 0.25rem 0.6rem; font-size: 0.72rem; font-weight: 600; text-align: center; letter-spacing: 0.05em; }
        .sidebar-nav { display: flex; flex-direction: column; gap: 0.25rem; padding: 0 0.75rem; flex: 1; }
        .nav-item { padding: 0.7rem 1rem; border-radius: 10px; color: #94a3b8; text-decoration: none; font-size: 0.9rem; transition: all 0.2s; }
        .nav-item:hover, .nav-item.active { background: rgba(16,185,129,0.1); color: #34d399; }
        .sidebar-footer { padding: 1rem 1.5rem; border-top: 1px solid rgba(255,255,255,0.05); }
        .user-info { color: #64748b; font-size: 0.8rem; margin-bottom: 0.2rem; }
        .role-tag { display: inline-block; background: rgba(16,185,129,0.1); color: #34d399; border-radius: 4px; padding: 0.1rem 0.4rem; font-size: 0.72rem; margin-bottom: 0.75rem; }
        .logout-btn { background: rgba(239,68,68,0.1); color: #f87171; border: 1px solid rgba(239,68,68,0.2); border-radius: 8px; padding: 0.5rem 1rem; cursor: pointer; font-size: 0.85rem; width: 100%; }
        .staff-main { flex: 1; padding: 2rem; overflow-y: auto; }
      `}</style>
    </div>
  );
}
