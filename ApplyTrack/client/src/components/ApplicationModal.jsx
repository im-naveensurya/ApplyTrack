import { useEffect, useState } from "react";
import { X } from "lucide-react";

const empty = { companyName: "", role: "", location: "", jobType: "Full-time", status: "Applied", appliedDate: new Date().toISOString().slice(0,10), interviewDate: "", jobDescription: "", notes: "" };
export default function ApplicationModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (initial) setForm({ ...empty, ...initial, appliedDate: initial.appliedDate?.slice(0,10) || empty.appliedDate, interviewDate: initial.interviewDate?.slice(0,10) || "" });
  }, [initial]);
  function change(event) { setForm(current => ({ ...current, [event.target.name]: event.target.value })); }
  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    try { await onSave({ ...form, interviewDate: form.interviewDate || null }); }
    finally { setSaving(false); }
  }
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="modal">
      <div className="modal-heading"><div><h2>{initial ? "Edit application" : "Add application"}</h2><p>Keep the details of this opportunity in one place.</p></div><button className="icon-button" onClick={onClose}><X/></button></div>
      <form onSubmit={submit} className="application-form">
        <label>Company name *<input name="companyName" value={form.companyName} onChange={change} required maxLength="100" placeholder="e.g. Google"/></label>
        <label>Job role *<input name="role" value={form.role} onChange={change} required maxLength="100" placeholder="e.g. Software Engineer"/></label>
        <div className="form-row">
          <label>Location<input name="location" value={form.location} onChange={change} placeholder="e.g. Bengaluru"/></label>
          <label>Job type<select name="jobType" value={form.jobType} onChange={change}>{["Full-time","Part-time","Internship","Contract","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
        </div>
        <div className="form-row">
          <label>Status<select name="status" value={form.status} onChange={change}>{["Applied","Shortlisted","Interview","Selected","Rejected"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Applied date<input type="date" name="appliedDate" value={form.appliedDate} onChange={change} required/></label>
        </div>
        <label>Interview date (optional)<input type="date" name="interviewDate" value={form.interviewDate} onChange={change}/></label>
        <label>Job description<textarea name="jobDescription" value={form.jobDescription} onChange={change} rows="3" maxLength="5000" placeholder="Paste a short description..."/></label>
        <label>Notes<textarea name="notes" value={form.notes} onChange={change} rows="2" maxLength="3000" placeholder="Recruiter details, preparation notes..."/></label>
        <div className="modal-actions"><button type="button" className="button button-light" onClick={onClose}>Cancel</button><button className="button button-primary" disabled={saving}>{saving ? "Saving..." : initial ? "Save changes" : "Add application"}</button></div>
      </form>
    </section>
  </div>;
}
