import { useEffect, useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, CheckCircle2, Clock3, Plus, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const statuses = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];
const icons = { Applied: Clock3, Shortlisted: TrendingUp, Interview: CalendarDays, Selected: CheckCircle2, Rejected: BriefcaseBusiness };
export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, byStatus: {} });
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    Promise.all([api.get("/applications/stats"), api.get("/applications")])
      .then(([s, a]) => { setStats(s.data); setRecent(a.data.applications.slice(0,5)); })
      .catch(err => setError(err.response?.data?.message || "Could not load dashboard."));
  }, []);
  return <div>
    <div className="page-heading"><div><div className="eyebrow">OVERVIEW</div><h1>Your dashboard</h1><p>Here's what's happening with your job search.</p></div><button className="button button-primary" onClick={() => navigate("/applications?new=1")}><Plus size={17}/> Add application</button></div>
    {error && <div className="alert-error">{error}</div>}
    <div className="stats-grid">
      <div className="stat-card total"><div className="stat-top"><span>Total applications</span><span className="stat-icon"><BriefcaseBusiness size={19}/></span></div><strong>{stats.total}</strong><small>Opportunities you're tracking</small></div>
      {statuses.slice(0,3).map(status => { const Icon = icons[status]; return <div className="stat-card" key={status}><div className="stat-top"><span>{status}</span><span className="stat-icon"><Icon size={19}/></span></div><strong>{stats.byStatus?.[status] || 0}</strong><small>Current applications</small></div>; })}
    </div>
    <div className="content-card status-card">
      <div className="section-heading"><div><h2>Application pipeline</h2><p>See where your applications stand.</p></div></div>
      <div className="pipeline">{statuses.map(status => <div className="pipeline-item" key={status}><div className={`pipeline-number status-${status.toLowerCase()}`}>{stats.byStatus?.[status] || 0}</div><span>{status}</span></div>)}</div>
    </div>
    <div className="content-card">
      <div className="section-heading"><div><h2>Recent applications</h2><p>Your latest tracked opportunities.</p></div><button className="text-button" onClick={() => navigate("/applications")}>View all <ArrowUpRight size={15}/></button></div>
      {recent.length === 0 ? <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={25}/></div><h3>No applications yet</h3><p>Add your first opportunity to start tracking your job search.</p><button className="button button-primary" onClick={() => navigate("/applications?new=1")}><Plus size={16}/> Add your first application</button></div> :
        <div className="table-wrap"><table><thead><tr><th>COMPANY & ROLE</th><th>DATE APPLIED</th><th>STATUS</th></tr></thead><tbody>{recent.map(app => <tr key={app._id} onClick={() => navigate("/applications")}><td><strong>{app.companyName}</strong><small>{app.role}</small></td><td>{new Date(app.appliedDate).toLocaleDateString()}</td><td><span className={`status-badge status-${app.status.toLowerCase()}`}>{app.status}</span></td></tr>)}</tbody></table></div>}
    </div>
  </div>;
}
