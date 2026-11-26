import { useEffect, useMemo, useState } from 'react';
import { BriefcaseBusiness, Plus, Search, Bell, ChevronDown, MapPin, CalendarDays, ExternalLink, Pencil, Trash2, X, TrendingUp, Users, Clock3, CheckCircle2, Filter, Sparkles } from 'lucide-react';
import { request } from './api';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];
const emptyForm = { company: '', role: '', location: '', jobType: 'Full-time', status: 'Applied', appliedDate: new Date().toISOString().slice(0, 10), link: '', notes: '' };

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [modal, setModal] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [notice, setNotice] = useState('');

  useEffect(() => { loadJobs(); }, []);
  async function loadJobs() {
    setLoading(true);
    try { setJobs(await request('/jobs')); }
    catch (e) { setNotice(e.message); }
    finally { setLoading(false); }
  }
  function openNew() { setEditing(null); setForm(emptyForm); setModal(true); }
  function openEdit(job) {
    setEditing(job._id);
    setForm({ ...job, appliedDate: new Date(job.appliedDate).toISOString().slice(0, 10) });
    setModal(true);
  }
  async function saveJob(e) {
    e.preventDefault();
    try {
      const path = editing ? `/jobs/${editing}` : '/jobs';
      await request(path, { method: editing ? 'PUT' : 'POST', body: JSON.stringify(form) });
      setModal(false); setNotice('Application saved successfully'); await loadJobs();
    } catch (e) { setNotice(e.message); }
  }
  async function deleteJob(id) {
    if (!window.confirm('Delete this application?')) return;
    try { await request(`/jobs/${id}`, { method: 'DELETE' }); setJobs(current => current.filter(j => j._id !== id)); setNotice('Application deleted'); }
    catch (e) { setNotice(e.message); }
  }
  const filtered = useMemo(() => jobs.filter(j => `${j.company} ${j.role} ${j.location}`.toLowerCase().includes(query.toLowerCase()) && (filter === 'All' || j.status === filter)), [jobs, query, filter]);
  const counts = useMemo(() => ({ total: jobs.length, applied: jobs.filter(j => j.status === 'Applied').length, interviews: jobs.filter(j => j.status === 'Interview').length, offers: jobs.filter(j => j.status === 'Offer').length }), [jobs]);

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><BriefcaseBusiness size={20}/></div><span>jobtrack</span></div>
      <div className="workspace-label">WORKSPACE</div>
      <div className="nav-item active"><BriefcaseBusiness size={18}/><span>Applications</span></div>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><TrendingUp size={18}/></div><strong>Keep moving forward</strong><p>Every application is a step closer to your next opportunity.</p></div>
        <div className="profile"><div className="avatar">JT</div><div><strong>JobTrack Workspace</strong><small>Application manager</small></div><ChevronDown size={15}/></div>
      </div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="breadcrumb">Workspace</span><span className="slash">/</span><strong>Dashboard</strong></div><div className="top-actions"><span className="today"><CalendarDays size={15}/> {new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</span><span className="avatar small">JT</span></div></header>
      <section className="content">
        <div className="page-heading"><div><div className="eyebrow">OVERVIEW</div><h1>Your job search dashboard <span className="wave">✦</span></h1><p className="muted">Keep every opportunity organized in one place.</p></div><button className="primary" onClick={openNew}><Plus size={18}/> Add application</button></div>
        {notice && <div className="notice" onClick={() => setNotice('')}>{notice}<button><X size={14}/></button></div>}
        <div className="stats-grid">
          <Stat icon={<BriefcaseBusiness/>} label="Total applications" value={counts.total} hint="Across all companies" tone="violet"/>
          <Stat icon={<Clock3/>} label="Applied" value={counts.applied} hint="Waiting for a response" tone="blue"/>
          <Stat icon={<Users/>} label="Interviews" value={counts.interviews} hint="Opportunities to connect" tone="orange"/>
          <Stat icon={<CheckCircle2/>} label="Offers received" value={counts.offers} hint="Your hard work pays off" tone="green"/>
        </div>
        <section className="panel">
          <div className="panel-head"><div><h2>Applications</h2><p className="muted">Add, update and monitor your job applications.</p></div><div className="table-tools"><div className="search-box"><Search size={16}/><input placeholder="Search companies or roles..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="filter-wrap"><Filter size={15}/><select value={filter} onChange={e=>setFilter(e.target.value)}>{['All',...STATUSES].map(s=><option key={s}>{s}</option>)}</select></div></div></div>
          <div className="table-wrap"><table><thead><tr><th>COMPANY & ROLE</th><th>DATE APPLIED</th><th>LOCATION</th><th>STATUS</th><th></th></tr></thead><tbody>
            {loading ? <tr><td colSpan="5" className="empty">Loading applications…</td></tr> : filtered.length === 0 ? <tr><td colSpan="5" className="empty"><div className="empty-icon"><BriefcaseBusiness size={22}/></div><strong>No applications found</strong><span>Add your first application or adjust your search.</span><button className="text-btn" onClick={openNew}>+ Add an application</button></td></tr> : filtered.map(job=><tr key={job._id}>
              <td><div className="company-cell"><div className="company-logo">{job.company?.[0]?.toUpperCase()}</div><div><strong>{job.company}</strong><span>{job.role}</span></div></div></td>
              <td>{new Date(job.appliedDate).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</td>
              <td><span className="location"><MapPin size={14}/>{job.location || 'Not specified'}</span></td>
              <td><span className={`status ${job.status.toLowerCase()}`}>{job.status}</span></td>
              <td><div className="row-actions">{job.link && <a href={job.link} target="_blank" rel="noreferrer" title="Open job listing"><ExternalLink size={15}/></a>}<button onClick={()=>openEdit(job)} title="Edit"><Pencil size={15}/></button><button onClick={()=>deleteJob(job._id)} title="Delete"><Trash2 size={15}/></button></div></td>
            </tr>)}
          </tbody></table></div>
          <div className="panel-foot"><span>Showing <strong>{filtered.length}</strong> of <strong>{jobs.length}</strong> applications</span><span className="live-dot">● Connected to database</span></div>
        </section>
        <div className="bottom-note"><Sparkles size={15}/> Small steps make big careers. Keep your momentum going.</div>
      </section>
    </main>
    {modal && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false);}}><div className="modal"><div className="modal-head"><div><h2>{editing ? 'Edit application' : 'Add an application'}</h2><p className="muted">Add the details so you can keep track.</p></div><button className="icon-btn" onClick={()=>setModal(false)}><X/></button></div><form onSubmit={saveJob} className="modal-form">
      <div className="two-col"><label>Company name *<input required value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="e.g. Google"/></label><label>Job title *<input required value={form.role} onChange={e=>setForm({...form,role:e.target.value})} placeholder="e.g. Frontend Developer"/></label></div>
      <div className="two-col"><label>Location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="e.g. Bengaluru / Remote"/></label><label>Employment type<select value={form.jobType} onChange={e=>setForm({...form,jobType:e.target.value})}>{['Full-time','Part-time','Internship','Contract'].map(x=><option key={x}>{x}</option>)}</select></label></div>
      <div className="two-col"><label>Application date<input type="date" value={form.appliedDate} onChange={e=>setForm({...form,appliedDate:e.target.value})}/></label><label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{STATUSES.map(x=><option key={x}>{x}</option>)}</select></label></div>
      <label>Job posting URL<input type="url" value={form.link} onChange={e=>setForm({...form,link:e.target.value})} placeholder="https://..."/></label>
      <label>Notes<textarea rows="3" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Recruiter contact, interview notes, next steps..."/></label>
      <div className="modal-actions"><button type="button" className="secondary" onClick={()=>setModal(false)}>Cancel</button><button type="submit" className="primary">{editing ? 'Save changes' : 'Add application'}</button></div>
    </form></div></div>}
  </div>;
}
function Stat({icon,label,value,hint,tone}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-hint">{hint}</div></div>; }
