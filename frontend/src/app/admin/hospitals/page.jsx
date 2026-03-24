"use client";
import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

function HospitalForm({ onSave, onCancel, initial }) {
  const [form, setForm] = useState(
    initial || {
      name: "", address: "", city: "", openingTime: "", closingTime: "",
      description: "", phone: "", verified: false,
      tags: "", insuranceAccepted: "",
    }
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem("token");
    const method = initial ? "PUT" : "POST";
    const url = initial ? `${API}/hospitals/${initial.id}` : `${API}/hospitals`;
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        ...form,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        insuranceAccepted: form.insuranceAccepted.split(",").map((t) => t.trim()).filter(Boolean),
      }),
    });
    setLoading(false);
    onSave();
  };

  const fields = [
    { key: "name", label: "Hospital Name", type: "text" },
    { key: "address", label: "Address", type: "text" },
    { key: "city", label: "City", type: "text" },
    { key: "openingTime", label: "Opening Time (HH:MM)", type: "text", placeholder: "08:00" },
    { key: "closingTime", label: "Closing Time (HH:MM)", type: "text", placeholder: "22:00" },
    { key: "phone", label: "Phone", type: "text" },
    { key: "tags", label: "Tags (comma-separated)", type: "text", placeholder: "Best for Heart, Top Rated" },
    { key: "insuranceAccepted", label: "Insurance (comma-separated)", type: "text", placeholder: "Ayushman Bharat, Private Insurance" },
  ];

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{initial ? "Edit Hospital" : "Add Hospital"}</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          {fields.map((f) => (
            <div key={f.key} className="form-group">
              <label>{f.label}</label>
              <input
                type={f.type}
                placeholder={f.placeholder || ""}
                value={form[f.key] || ""}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              />
            </div>
          ))}
          <div className="form-group full-width">
            <label>Description</label>
            <textarea
              value={form.description || ""}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
            />
          </div>
          <div className="form-group">
            <label>
              <input type="checkbox" checked={form.verified} onChange={(e) => setForm({ ...form, verified: e.target.checked })} />
              {" Verified Hospital"}
            </label>
          </div>
          <div className="form-actions full-width">
            <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn-save" disabled={loading}>{loading ? "Saving..." : "Save"}</button>
          </div>
        </form>
      </div>
      <style jsx>{`
        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 100; }
        .modal { background: #1e293b; border-radius: 16px; padding: 2rem; width: 90%; max-width: 640px; max-height: 90vh; overflow-y: auto; }
        .modal h2 { color: #fff; margin-bottom: 1.5rem; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.4rem; }
        .full-width { grid-column: 1 / -1; }
        .form-group label { color: #94a3b8; font-size: 0.82rem; }
        .form-group input, .form-group textarea { background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 0.6rem 0.75rem; color: #fff; font-size: 0.9rem; }
        .form-group textarea { resize: vertical; }
        .form-actions { display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 0.5rem; }
        .btn-cancel { background: rgba(255,255,255,0.05); color: #94a3b8; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 0.6rem 1.25rem; cursor: pointer; }
        .btn-save { background: linear-gradient(135deg, #3b82f6, #6366f1); color: #fff; border: none; border-radius: 8px; padding: 0.6rem 1.25rem; cursor: pointer; font-weight: 600; }
      `}</style>
    </div>
  );
}

export default function AdminHospitals() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  const fetchHospitals = async () => {
    setLoading(true);
    const res = await fetch(`${API}/hospitals?page=${page}&limit=10`);
    const data = await res.json();
    if (data.success) { setHospitals(data.data); setPagination(data.pagination); }
    setLoading(false);
  };

  const deleteHospital = async (id) => {
    if (!confirm("Delete this hospital?")) return;
    const token = localStorage.getItem("token");
    await fetch(`${API}/hospitals/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    fetchHospitals();
  };

  useEffect(() => { fetchHospitals(); }, [page]);

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">🏥 Manage Hospitals</h1>
        <button className="btn-add" onClick={() => { setEditing(null); setShowForm(true); }}>+ Add Hospital</button>
      </div>
      {showForm && (
        <HospitalForm
          initial={editing}
          onSave={() => { setShowForm(false); fetchHospitals(); }}
          onCancel={() => setShowForm(false)}
        />
      )}
      {loading ? <p className="loading">Loading...</p> : (
        <>
          <table className="data-table">
            <thead>
              <tr><th>Name</th><th>City</th><th>Rating</th><th>Verified</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {hospitals.map((h) => (
                <tr key={h.id}>
                  <td>{h.name}</td>
                  <td>{h.city}</td>
                  <td>⭐ {h.rating}</td>
                  <td>{h.verified ? "✅" : "❌"}</td>
                  <td>
                    <button className="btn-edit" onClick={() => { setEditing({ ...h, tags: h.tags.join(", "), insuranceAccepted: h.insuranceAccepted.join(", ") }); setShowForm(true); }}>Edit</button>
                    <button className="btn-del" onClick={() => deleteHospital(h.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pagination">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} className="pg-btn">← Prev</button>
            <span>Page {pagination.page} of {pagination.totalPages}</span>
            <button onClick={() => setPage((p) => p + 1)} disabled={page >= pagination.totalPages} className="pg-btn">Next →</button>
          </div>
        </>
      )}
      <style jsx>{`
        .page { color: #e2e8f0; }
        .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .page-title { font-size: 1.5rem; font-weight: 700; color: #fff; }
        .loading { color: #64748b; }
        .btn-add { background: linear-gradient(135deg, #3b82f6, #6366f1); color: #fff; border: none; border-radius: 10px; padding: 0.65rem 1.25rem; cursor: pointer; font-weight: 600; }
        .data-table { width: 100%; border-collapse: collapse; background: rgba(255,255,255,0.03); border-radius: 12px; overflow: hidden; }
        .data-table th { background: rgba(255,255,255,0.05); color: #64748b; text-align: left; padding: 0.75rem 1rem; font-size: 0.8rem; text-transform: uppercase; }
        .data-table td { padding: 0.85rem 1rem; color: #e2e8f0; border-bottom: 1px solid rgba(255,255,255,0.04); font-size: 0.9rem; }
        .data-table tr:last-child td { border-bottom: none; }
        .btn-edit { background: rgba(59,130,246,0.15); color: #60a5fa; border: 1px solid rgba(59,130,246,0.25); border-radius: 6px; padding: 0.3rem 0.7rem; cursor: pointer; margin-right: 0.5rem; font-size: 0.82rem; }
        .btn-del { background: rgba(239,68,68,0.1); color: #f87171; border: 1px solid rgba(239,68,68,0.2); border-radius: 6px; padding: 0.3rem 0.7rem; cursor: pointer; font-size: 0.82rem; }
        .pagination { display: flex; align-items: center; gap: 1rem; justify-content: center; margin-top: 1.5rem; color: #94a3b8; }
        .pg-btn { background: rgba(255,255,255,0.05); color: #94a3b8; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 0.4rem 0.9rem; cursor: pointer; }
        .pg-btn:disabled { opacity: 0.4; cursor: not-allowed; }
      `}</style>
    </div>
  );
}
