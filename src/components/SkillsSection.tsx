"use client";

import { motion } from "framer-motion";

const skillCategories = [
  { title: "Languages", skills: ["C#", "Python", "TypeScript", "JavaScript", "SQL", "HTML5", "CSS3"] },
  {
    title: "Backend",
    skills: ["ASP.NET Core", "Web API", "RESTful APIs", "Entity Framework Core", "LINQ", "MediatR", "SignalR", "FastAPI", "Microservices", "API Gateway"],
  },
  {
    title: "Frontend & Mobile",
    skills: ["Angular", "React", "Next.js", "Bootstrap", "Tailwind CSS", "Responsive Web Design", "Flutter", "Riverpod"],
  },
  {
    title: "Databases",
    skills: ["SQL Server", "MySQL", "PostgreSQL", "Firebase", "SQLAlchemy", "Alembic", "Stored Procedures", "Query Optimization", "Data Migration"],
  },
  {
    title: "Architecture & Practices",
    skills: ["Clean Architecture", "OOP", "Design Patterns", "Dependency Injection", "Unit Testing", "Agile/Scrum", "SDLC"],
  },
  {
    title: "Security & Integrations",
    skills: ["JWT Authentication", "Role-Based Access Control", "Razorpay", "LiveKit", "WebSockets", "Firebase Cloud Messaging", "Google Maps API"],
  },
  { title: "Cloud & DevOps", skills: ["Azure", "AWS", "DigitalOcean", "Docker", "Nginx", "Caddy", "Git", "GitHub"] },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Skills</h2>
        <dl className="divide-y divide-border border-y border-border">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4 }}
              className="grid md:grid-cols-[14rem_1fr] gap-3 md:gap-8 py-6"
            >
              <dt className="text-lg font-bold">{category.title}</dt>
              <dd className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-primary/10 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
