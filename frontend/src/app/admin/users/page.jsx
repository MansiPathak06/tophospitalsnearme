"use client";
import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch users (admin only)
    const token = localStorage.getItem("token");
    fetch(`${API}/analytics`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then(async () => {
        // Direct user list endpoint — we'll use a simple approach loading from the registrations
        // Ideally add GET /users admin route; for now show prompt
        setLoading(false);
      });
  }, []);

  return (
    <div className="page">
      <h1 className="page-title">👥 Manage Users</h1>
      <div className="info-card">
        <p>
          User management is handled via the API. To add a new admin or staff user, use the register endpoint with a role field set to <code>admin</code> or <code>staff</code>.
        </p>
        <br />
        <h3>Default Credentials</h3>
        <table className="cred-table">
          <thead><tr><th>Role</th><th>Email</th><th>Password</th></tr></thead>
          <tbody>
            <tr><td>Admin</td><td>admin@tophospitals.com</td><td>Admin@123</td></tr>
            <tr><td>Staff</td><td>staff@tophospitals.com</td><td>Staff@123</td></tr>
          </tbody>
        </table>
        <br />
        <p style={{ color: "#94a3b8", fontSize: "0.85rem" }}>
          💡 Tip: Add a <code>GET /api/v1/users</code> admin-only route in the backend to list all users here.
        </p>
      </div>
      <style jsx>{`
        .page { color: #e2e8f0; }
        .page-title { font-size: 1.5rem; font-weight: 700; color: #fff; margin-bottom: 1.5rem; }
        .info-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 2rem; max-width: 640px; }
        .info-card p, .info-card h3 { color: #94a3b8; margin: 0; }
        .info-card h3 { color: #e2e8f0; margin-bottom: 0.75rem; }
        code { background: rgba(99,102,241,0.15); color: #a5b4fc; padding: 0.1rem 0.4rem; border-radius: 4px; font-size: 0.85rem; }
        .cred-table { width: 100%; border-collapse: collapse; }
        .cred-table th { color: #64748b; text-align: left; padding: 0.5rem 0.75rem; font-size: 0.8rem; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.06); }
        .cred-table td { padding: 0.6rem 0.75rem; color: #e2e8f0; font-size: 0.9rem; font-family: monospace; }
      `}</style>
    </div>
  );
}
