import { useEffect, useMemo, useState } from "react";
import { api, type Job, type NewJob } from "./api";

const emptyJob: NewJob = {
  title: "",
  company: "",
  location: "",
  type: "Full-time",
  salary: "",
  description: "",
};

export default function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Job | null>(null);
  const [showPost, setShowPost] = useState(false);

  async function refresh(q = "") {
    setLoading(true);
    setError(null);
    try {
      setJobs(await api.listJobs(q));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => void refresh(query), 250);
    return () => clearTimeout(t);
  }, [query]);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo">◆</span>
          <span>Jobs</span>
        </div>
        <button className="btn btn-primary" onClick={() => setShowPost(true)}>
          Post a job
        </button>
      </header>

      <section className="hero">
        <h1>Find your next role</h1>
        <p>Browse open positions from teams building the future.</p>
        <input
          className="search"
          placeholder="Search by title, company, or location…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </section>

      <main className="content">
        {loading && <p className="muted">Loading jobs…</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && jobs.length === 0 && (
          <p className="muted">No jobs found. Be the first to post one!</p>
        )}
        <div className="job-grid">
          {jobs.map((job) => (
            <button key={job.id} className="job-card" onClick={() => setSelected(job)}>
              <div className="job-card-head">
                <h3>{job.title}</h3>
                <span className={`tag tag-${job.type.replace(/\s/g, "").toLowerCase()}`}>
                  {job.type}
                </span>
              </div>
              <p className="company">{job.company}</p>
              <div className="job-meta">
                <span>📍 {job.location}</span>
                {job.salary && <span>💰 {job.salary}</span>}
              </div>
            </button>
          ))}
        </div>
      </main>

      {selected && (
        <JobModal job={selected} onClose={() => setSelected(null)} />
      )}
      {showPost && (
        <PostJobModal
          onClose={() => setShowPost(false)}
          onCreated={() => {
            setShowPost(false);
            void refresh(query);
          }}
        />
      )}
    </div>
  );
}

function JobModal({ job, onClose }: { job: Job; onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cover, setCover] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api.apply(job.id, { name, email, cover_letter: cover });
      setDone(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Overlay onClose={onClose}>
      <div className="modal-head">
        <div>
          <h2>{job.title}</h2>
          <p className="company">{job.company}</p>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>
      <div className="job-meta">
        <span>📍 {job.location}</span>
        <span className="tag">{job.type}</span>
        {job.salary && <span>💰 {job.salary}</span>}
      </div>
      {job.description && <p className="description">{job.description}</p>}

      <hr />

      {done ? (
        <div className="success">
          ✅ Application submitted! {name}, we'll be in touch at {email}.
        </div>
      ) : (
        <form className="form" onSubmit={submit}>
          <h3>Apply for this role</h3>
          {error && <p className="error">{error}</p>}
          <label>
            Full name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            Cover letter
            <textarea
              rows={4}
              value={cover}
              onChange={(e) => setCover(e.target.value)}
              placeholder="Tell us why you're a great fit…"
            />
          </label>
          <button className="btn btn-primary" disabled={submitting} type="submit">
            {submitting ? "Submitting…" : "Submit application"}
          </button>
        </form>
      )}
    </Overlay>
  );
}

function PostJobModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: () => void;
}) {
  const [form, setForm] = useState<NewJob>(emptyJob);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = useMemo(
    () => form.title && form.company && form.location,
    [form],
  );

  function update<K extends keyof NewJob>(key: K, value: NewJob[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api.createJob(form);
      onCreated();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Overlay onClose={onClose}>
      <div className="modal-head">
        <h2>Post a new job</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>
      <form className="form" onSubmit={submit}>
        {error && <p className="error">{error}</p>}
        <label>
          Job title *
          <input value={form.title} onChange={(e) => update("title", e.target.value)} required />
        </label>
        <label>
          Company *
          <input
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            required
          />
        </label>
        <div className="row">
          <label>
            Location *
            <input
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              required
            />
          </label>
          <label>
            Type
            <select value={form.type} onChange={(e) => update("type", e.target.value)}>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
              <option>Internship</option>
            </select>
          </label>
        </div>
        <label>
          Salary
          <input
            value={form.salary}
            onChange={(e) => update("salary", e.target.value)}
            placeholder="e.g. $120k – $150k"
          />
        </label>
        <label>
          Description
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
          />
        </label>
        <button className="btn btn-primary" disabled={!canSubmit || submitting} type="submit">
          {submitting ? "Posting…" : "Publish job"}
        </button>
      </form>
    </Overlay>
  );
}

function Overlay({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
