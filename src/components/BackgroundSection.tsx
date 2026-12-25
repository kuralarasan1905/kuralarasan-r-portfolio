import JobMatch from "./JobMatch";

const jobs = [
  {
    company: "Freelance",
    role: "Full Stack Developer",
    period: "Aug 2025 to now",
    text: "Delivered four client projects for Demrich Enterprises and Content Vision alongside full-time work, from requirements to support.",
  },
  {
    company: "Krya Solutions",
    role: ".NET Full Stack Developer",
    period: "May 2026 to Dec 2026",
    text: "Delivered six modules of ProcureZen, and tuned SQL queries and stored procedures across the platform.",
  },
  {
    company: "BridgeLabz Solutions",
    role: ".NET Full Stack Developer",
    period: "Feb 2025 to May 2026",
    text: "Built clean-architecture APIs and live dashboards that replaced manual reporting. Delivered two client applications end to end.",
  },
  {
    company: "QuickZeal Solutions",
    role: "Junior Web Developer",
    period: "Jun 2023 to Dec 2024",
    text: "Moved legacy data and features to ASP.NET Core with full data integrity, and resolved production issues.",
  },
];

const skills = [
  ["Backend", "ASP.NET Core, C#, Web API, Entity Framework Core, MediatR, SignalR, Python, FastAPI, Microservices"],
  ["Frontend and mobile", "Angular, React, Next.js, TypeScript, Tailwind CSS, Bootstrap, Flutter"],
  ["Data", "SQL Server, MySQL, PostgreSQL, Firebase, stored procedures, query tuning, data migration"],
  ["Security and integrations", "JWT, role-based access, Razorpay, LiveKit, WebSockets, Google Maps API"],
  ["Cloud", "Docker, Nginx, Caddy, DigitalOcean, Azure, AWS, Git"],
  ["Practices", "Clean architecture, design patterns, dependency injection, unit testing, Agile/Scrum"],
];

const education = [
  ["B.E. Computer Science and Engineering", "Priyadarshini Engineering College, Anna University, 2018 to 2022"],
  ["Python Developer course", "Besant Technologies"],
  ["AWS Cloud Practitioner course", "GeeksforGeeks"],
];

export default function BackgroundSection() {
  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="max-w-3xl text-4xl leading-[1.05] lg:text-6xl">3.5 years, eight applications</h2>
        <ul className="mt-12 border-b border-border">
          {jobs.map((job) => (
            <li key={job.company} className="grid gap-x-10 gap-y-3 border-t border-border py-7 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <h3 className="text-2xl">{job.company}</h3>
                <p className="mt-1">{job.role}</p>
                <p className="text-muted-foreground">{job.period}</p>
              </div>
              <p className="max-w-prose text-lg text-pretty">{job.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-x-16 gap-y-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="text-3xl">What I work with</h3>
            <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {skills.map(([name, list]) => (
                <div key={name}>
                  <dt className="font-semibold">{name}</dt>
                  <dd className="mt-1 text-muted-foreground text-pretty">{list}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-14 text-3xl">Education</h3>
            <ul className="mt-5 space-y-3">
              {education.map(([name, where]) => (
                <li key={name}>
                  <span className="font-semibold">{name}</span>
                  <br />
                  <span className="text-muted-foreground">{where}</span>
                </li>
              ))}
            </ul>
          </div>
          <JobMatch />
        </div>
      </div>
    </section>
  );
}
