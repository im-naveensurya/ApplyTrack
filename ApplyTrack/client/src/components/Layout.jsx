import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, LayoutDashboard, ListChecks, LogOut, Plus } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function handleLogout() { logout(); navigate("/login"); }
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark"><BriefcaseBusiness size={21}/></span><span>ApplyTrack</span></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>
        <NavLink to="/" end><LayoutDashboard size={18}/> Dashboard</NavLink>
        <NavLink to="/applications"><ListChecks size={18}/> Applications</NavLink>
      </nav>
      <div className="sidebar-bottom">
        <div className="user-mini"><div className="avatar">{user?.name?.charAt(0).toUpperCase()}</div><div><strong>{user?.name}</strong><small>{user?.email}</small></div></div>
        <button className="logout-button" onClick={handleLogout}><LogOut size={17}/> Sign out</button>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar"><span>Job search workspace</span><button className="button button-primary button-small" onClick={() => navigate("/applications?new=1")}><Plus size={16}/> Add application</button></header>
      <div className="page-content"><Outlet/></div>
    </main>
  </div>;
}
