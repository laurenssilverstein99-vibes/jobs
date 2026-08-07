import express from "express";
import cors from "cors";
import { db, type Job } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT ?? 3001);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.get("/api/jobs", (req, res) => {
  const search = typeof req.query.q === "string" ? req.query.q.trim() : "";
  let jobs: Job[];
  if (search) {
    const like = `%${search}%`;
    jobs = db
      .prepare(
        `SELECT * FROM jobs
         WHERE title LIKE ? OR company LIKE ? OR location LIKE ? OR description LIKE ?
         ORDER BY created_at DESC, id DESC`,
      )
      .all(like, like, like, like) as Job[];
  } else {
    jobs = db.prepare("SELECT * FROM jobs ORDER BY created_at DESC, id DESC").all() as Job[];
  }
  res.json(jobs);
});

app.get("/api/jobs/:id", (req, res) => {
  const job = db.prepare("SELECT * FROM jobs WHERE id = ?").get(req.params.id) as Job | undefined;
  if (!job) {
    res.status(404).json({ error: "Job not found" });
    return;
  }
  res.json(job);
});

app.post("/api/jobs", (req, res) => {
  const { title, company, location, type, salary, description } = req.body ?? {};
  if (!title || !company || !location) {
    res.status(400).json({ error: "title, company, and location are required" });
    return;
  }
  const info = db
    .prepare(
      `INSERT INTO jobs (title, company, location, type, salary, description)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
    .run(
      String(title),
      String(company),
      String(location),
      type ? String(type) : "Full-time",
      salary ? String(salary) : null,
      description ? String(description) : "",
    );
  const job = db.prepare("SELECT * FROM jobs WHERE id = ?").get(info.lastInsertRowid) as Job;
  res.status(201).json(job);
});

app.get("/api/jobs/:id/applications", (req, res) => {
  const apps = db
    .prepare("SELECT * FROM applications WHERE job_id = ? ORDER BY created_at DESC, id DESC")
    .all(req.params.id);
  res.json(apps);
});

app.post("/api/jobs/:id/applications", (req, res) => {
  const job = db.prepare("SELECT id FROM jobs WHERE id = ?").get(req.params.id);
  if (!job) {
    res.status(404).json({ error: "Job not found" });
    return;
  }
  const { name, email, cover_letter } = req.body ?? {};
  if (!name || !email) {
    res.status(400).json({ error: "name and email are required" });
    return;
  }
  const info = db
    .prepare(
      `INSERT INTO applications (job_id, name, email, cover_letter)
       VALUES (?, ?, ?, ?)`,
    )
    .run(req.params.id, String(name), String(email), cover_letter ? String(cover_letter) : "");
  const application = db.prepare("SELECT * FROM applications WHERE id = ?").get(info.lastInsertRowid);
  res.status(201).json(application);
});

app.listen(PORT, () => {
  console.log(`Jobs API listening on http://localhost:${PORT}`);
});
