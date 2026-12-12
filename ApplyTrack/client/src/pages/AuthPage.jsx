import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/" replace/>;
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      if (isRegister) await register(form.name, form.email, form.password);
      else await login(form.email, form.password);
      navigate("/");
    } catch (err) { setError(err.response?.data?.message || "Unable to connect. Check that the backend is running."); }
    finally { setBusy(false); }
  }
  return <div className="auth-page">
    <div className="auth-brand"><span className="brand-mark"><BriefcaseBusiness size={22}/></span> ApplyTrack</div>
    <div className="auth-card">
      <div className="auth-icon"><BriefcaseBusiness size={23}/></div>
      <h1>{isRegister ? "Create your account" : "Welcome back"}</h1>
      <p>{isRegister ? "Start organizing your job search today." : "Sign in to continue to your workspace."}</p>
      {error && <div className="alert-error">{error}</div>}
      <form onSubmit={submit} className="auth-form">
        {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} required minLength="2" maxLength="60" placeholder="Your name"/></label>}
        <label>Email address<input type="email" name="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label>
        <label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength={isRegister ? 8 : 1} placeholder={isRegister ? "At least 8 characters" : "Your password"}/></label>
        <button className="button button-primary auth-submit" disabled={busy}>{busy ? "Please wait..." : isRegister ? "Create account" : "Sign in"}</button>
      </form>
      <div className="auth-switch">{isRegister ? "Already have an account?" : "New to ApplyTrack?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></div>
    </div>
    <div className="auth-footer">A clearer way to manage your next career move.</div>
  </div>;
}
