"use client";

import { motion } from "framer-motion";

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
    <section id="experience" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Experience</h2>
        <ol className="relative border-l border-border ml-2 space-y-12">
          {experiences.map((exp) => (
            <motion.li
              key={exp.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="relative pl-8"
            >
              <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-blue-500 ring-4 ring-background" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
                <h3 className="text-xl md:text-2xl font-bold">{exp.company}</h3>
                <p className="text-sm text-muted-foreground whitespace-nowrap">{exp.period}</p>
              </div>
              <p className="font-medium mb-3">{exp.title}, Chennai</p>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground marker:text-blue-500">
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-2 mt-4" aria-label="Technologies">
                {exp.tech.map((tech) => (
                  <li key={tech} className="px-3 py-1 bg-primary/10 rounded-full text-xs font-medium">
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
