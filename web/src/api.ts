export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string | null;
  description: string;
  created_at: string;
}

export interface Application {
  id: number;
  job_id: number;
  name: string;
  email: string;
  cover_letter: string;
  created_at: string;
}

export interface NewJob {
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
}

export interface NewApplication {
  name: string;
  email: string;
  cover_letter: string;
}

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  listJobs: (q = ""): Promise<Job[]> =>
    fetch(`/api/jobs${q ? `?q=${encodeURIComponent(q)}` : ""}`).then((r) => handle<Job[]>(r)),

  createJob: (job: NewJob): Promise<Job> =>
    fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    }).then((r) => handle<Job>(r)),

  apply: (jobId: number, application: NewApplication): Promise<Application> =>
    fetch(`/api/jobs/${jobId}/applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(application),
    }).then((r) => handle<Application>(r)),
};
