"use client";
import { useState, useEffect } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function StaffAddHospital() {
  const [form, setForm] = useState({
    name: "", address: "", city: "", openingTime: "", closingTime: "",
    description: "", phone: "", tags: "", insuranceAccepted: "",
  });
  const [status, setStatus] = useState(null); // { type: 'success'|'error', msg }
  const [loading, setLoading] = useState(false);
  const [specialities, setSpecialities] = useState([]);
  const [selectedSpecialities, setSelectedSpecialities] = useState([]);

  useEffect(() => {
    fetch(`${API}/hospitals`)
      .then((r) => r.json())
      .then(() => {
        // Could load specialities from a dedicated route; hardcoded for now
        setSpecialities(["Cardiology","Neurology","Orthopedics","Pediatrics","Oncology","Gynecology","Dermatology","General Medicine","ENT","Ophthalmology"]);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`${API}/hospitals`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          ...form,
          tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
          insuranceAccepted: form.insuranceAccepted.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add hospital");
      setStatus({ type: "success", msg: `Hospital "${data.data.name}" added successfully!` });
      setForm({ name:"",address:"",city:"",openingTime:"",closingTime:"",description:"",phone:"",tags:"",insuranceAccepted:"" });
    } catch (err) {
      setStatus({ type: "error", msg: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">🏥 Add New Hospital</h1>
      <div className="access-note">ℹ️ Staff can add hospitals only. Editing and deletion require admin access.</div>
      {status && <div className={`alert alert-${status.type}`}>{status.msg}</div>}
      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-grid">
          {[
            { key:"name", label:"Hospital Name", req:true },
            { key:"city", label:"City", req:true },
            { key:"address", label:"Full Address", req:true },
            { key:"phone", label:"Phone Number" },
            { key:"openingTime", label:"Opening Time", placeholder:"08:00" },
            { key:"closingTime", label:"Closing Time", placeholder:"22:00" },
            { key:"tags", label:"Tags (comma-separated)", placeholder:"Best for Heart, Top Rated" },
            { key:"insuranceAccepted", label:"Insurance Accepted", placeholder:"Ayushman Bharat, Private Insurance" },
          ].map((f) => (
            <div key={f.key} className="form-group">
              <label>{f.label}{f.req && " *"}</label>
              <input type="text" placeholder={f.placeholder || ""} value={form[f.key]} required={!!f.req}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
            </div>
          ))}
          <div className="form-group full-width">
            <label>Description</label>
            <textarea rows={4} value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
        </div>
        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? "Adding Hospital..." : "➕ Add Hospital"}
        </button>
      </form>
      <style jsx>{`
        .page { color: #e2e8f0; max-width: 720px; }
        .page-title { font-size: 1.5rem; font-weight: 700; color: #fff; margin-bottom: 0.75rem; }
        .access-note { background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.2); color: #34d399; border-radius: 10px; padding: 0.65rem 1rem; font-size: 0.85rem; margin-bottom: 1.25rem; }
        .alert { padding: 0.75rem 1rem; border-radius: 10px; margin-bottom: 1rem; font-size: 0.9rem; }
        .alert-success { background: rgba(16,185,129,0.1); color: #34d399; border: 1px solid rgba(16,185,129,0.25); }
        .alert-error { background: rgba(239,68,68,0.1); color: #f87171; border: 1px solid rgba(239,68,68,0.25); }
        .form-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 16px; padding: 1.75rem; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.4rem; }
        .full-width { grid-column: 1 / -1; }
        .form-group label { color: #94a3b8; font-size: 0.82rem; }
        .form-group input, .form-group textarea { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 0.65rem 0.8rem; color: #fff; font-size: 0.9rem; }
        .form-group textarea { resize: vertical; }
        .btn-submit { background: linear-gradient(135deg, #10b981, #059669); color: #fff; border: none; border-radius: 10px; padding: 0.75rem 1.75rem; font-size: 1rem; font-weight: 600; cursor: pointer; transition: opacity 0.2s; }
        .btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>
    </div>
  );
}
