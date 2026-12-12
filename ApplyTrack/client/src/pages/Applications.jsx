import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { BriefcaseBusiness, Edit2, Plus, Search, Trash2 } from "lucide-react";
import api from "../services/api";
import ApplicationModal from "../components/ApplicationModal";

export default function Applications() {
  const [params, setParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [modal, setModal] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true); setError("");
    try {
      const { data } = await api.get("/applications", { params: { status, search, sort } });
      setItems(data.applications);
    } catch (err) { setError(err.response?.data?.message || "Could not load applications."); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, [status, search, sort]);
  useEffect(() => { if (params.get("new") === "1") { setModal("new"); setParams({}); } }, [params, setParams]);

  async function save(payload) {
    try {
      if (modal !== "new") await api.put(`/applications/${modal._id}`, payload);
      else await api.post("/applications", payload);
      setModal(null); await load();
    } catch (err) { setError(err.response?.data?.message || "Could not save application."); throw err; }
  }
  async function remove(id) {
    if (!window.confirm("Delete this application? This cannot be undone.")) return;
    try { await api.delete(`/applications/${id}`); await load(); }
    catch (err) { setError(err.response?.data?.message || "Could not delete application."); }
  }

  return <div>
    <div className="page-heading"><div><div className="eyebrow">YOUR PIPELINE</div><h1>Applications</h1><p>Manage and keep track of every opportunity.</p></div><button className="button button-primary" onClick={() => setModal("new")}><Plus size={17}/> Add application</button></div>
    <div className="content-card applications-card">
      <div className="toolbar">
        <div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company or role..."/></div>
        <select value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{["Applied","Shortlisted","Interview","Selected","Rejected"].map(x=><option key={x}>{x}</option>)}</select>
        <select value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select>
      </div>
      {error && <div className="alert-error">{error}</div>}
      {loading ? <div className="loading-inline">Loading applications...</div> : items.length === 0 ? <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={25}/></div><h3>No matching applications</h3><p>Try changing your search or add a new application.</p><button className="button button-primary" onClick={() => setModal("new")}><Plus size={16}/> Add application</button></div> :
        <div className="table-wrap"><table><thead><tr><th>COMPANY & ROLE</th><th>LOCATION</th><th>APPLIED DATE</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{items.map(app => <tr key={app._id}><td><strong>{app.companyName}</strong><small>{app.role} · {app.jobType}</small></td><td>{app.location || "—"}</td><td>{new Date(app.appliedDate).toLocaleDateString()}</td><td><span className={`status-badge status-${app.status.toLowerCase()}`}>{app.status}</span></td><td><div className="row-actions"><button className="icon-button" title="Edit" onClick={() => setModal(app)}><Edit2 size={16}/></button><button className="icon-button danger" title="Delete" onClick={() => remove(app._id)}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>}
      <div className="table-foot">{items.length} application{items.length === 1 ? "" : "s"} found</div>
    </div>
    {modal && <ApplicationModal initial={modal === "new" ? null : modal} onClose={() => setModal(null)} onSave={save}/>}
  </div>;
}
