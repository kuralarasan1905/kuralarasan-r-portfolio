const experiences = [
  {
    title: "Full Stack Developer",
    company: "Freelance",
    period: "Aug 2025 - Present",
    points: [
      "Delivered 4 client projects for Demrich Enterprises Pvt. Ltd. and Content Vision, part-time alongside full-time employment",
      "Owned requirements, development, deployment and support",
    ],
    tech: ["FastAPI", "Next.js", "Flutter", "ASP.NET Core", "Angular", "DigitalOcean"],
  },
  {
    title: ".NET Full Stack Developer",
    company: "Krya Solutions Pvt. Ltd.",
    period: "May 2026 - Dec 2026",
    points: [
      "Developed core features of ProcureZen, an enterprise Procure-to-Pay platform for internal procurement teams",
      "Delivered 6 end-to-end modules: Vendor Management, Purchase Requisition, Purchase Order, Approval Workflow, GRN and Invoice Management",
      "Optimized SQL queries and stored procedures to improve API response times across the platform",
    ],
    tech: ["ASP.NET Core", "Angular", "MySQL", "Microservices"],
  },
  {
    title: ".NET Full Stack Developer",
    company: "BridgeLabz Solutions Pvt. Ltd.",
    period: "Feb 2025 - May 2026",
    points: [
      "Designed ASP.NET Core Web APIs using clean architecture (MediatR, Repository and Service layers)",
      "Engineered real-time result tracking and analytics dashboards with SignalR, replacing manual reporting",
      "Delivered 2 client applications end to end: a Python/React POS system and an Angular/Firebase catering platform",
      "Reduced production incidents through debugging and performance troubleshooting across frontend and backend",
    ],
    tech: ["ASP.NET Core", "SignalR", "Angular", "Python", "React", "Firebase"],
  },
  {
    title: "Junior Web Developer",
    company: "QuickZeal Solutions Pvt. Ltd.",
    period: "Jun 2023 - Dec 2024",
    points: [
      "Developed and maintained web application modules supporting day-to-day business operations",
      "Migrated legacy system data and functionality to ASP.NET Core with full data integrity",
      "Automated CRUD operations with Entity Framework and resolved production issues",
    ],
    tech: ["ASP.NET", "Angular", "SQL Server", "Entity Framework"],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">Where I have worked</h2>
        <ol className="mt-14 border-b-2 border-foreground">
          {experiences.map((exp) => (
            <li key={exp.company} className="grid gap-x-10 gap-y-5 border-t-2 border-foreground py-10 lg:grid-cols-2">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight lg:text-4xl">
                  {exp.company}
                </h3>
                <p className="mt-2 text-lg">{exp.title}</p>
                <p className="text-lg text-muted-foreground">{exp.period}</p>
              </div>
              <div>
                <ul className="list-disc space-y-2 pl-5 text-lg text-pretty marker:text-[#ff7448]">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="mt-4 font-semibold">{exp.tech.join(", ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
