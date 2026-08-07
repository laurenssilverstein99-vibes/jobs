import { db } from "./db.js";

const sampleJobs = [
  {
    title: "Senior Frontend Engineer",
    company: "Aurora Labs",
    location: "Remote",
    type: "Full-time",
    salary: "$140k – $180k",
    description:
      "Build delightful, accessible interfaces in React and TypeScript. You'll own features end to end and partner closely with design.",
  },
  {
    title: "Backend Engineer (Node.js)",
    company: "Northwind Systems",
    location: "Berlin, DE",
    type: "Full-time",
    salary: "€75k – €95k",
    description:
      "Design resilient APIs and data pipelines. Experience with Node.js, SQL, and distributed systems is a plus.",
  },
  {
    title: "Product Designer",
    company: "Sculpt",
    location: "New York, NY",
    type: "Full-time",
    salary: "$110k – $150k",
    description:
      "Shape the product experience from concept to ship. Strong systems thinking and a great eye for detail required.",
  },
  {
    title: "DevOps Engineer",
    company: "Cloudpeak",
    location: "Remote (EU)",
    type: "Contract",
    salary: "€500 / day",
    description:
      "Own our Kubernetes platform and CI/CD tooling. Help teams ship faster with confidence.",
  },
  {
    title: "Data Analyst (Growth)",
    company: "Beacon",
    location: "London, UK",
    type: "Part-time",
    salary: "£45k pro-rata",
    description:
      "Turn raw product data into actionable insights that drive growth experiments across the funnel.",
  },
];

const count = (db.prepare("SELECT COUNT(*) AS n FROM jobs").get() as { n: number }).n;

if (count > 0) {
  console.log(`Database already has ${count} job(s); skipping seed.`);
  process.exit(0);
}

const insert = db.prepare(
  `INSERT INTO jobs (title, company, location, type, salary, description)
   VALUES (@title, @company, @location, @type, @salary, @description)`,
);

const insertMany = db.transaction((jobs: typeof sampleJobs) => {
  for (const job of jobs) insert.run(job);
});

insertMany(sampleJobs);
console.log(`Seeded ${sampleJobs.length} jobs.`);
