"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Globe } from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";

type Project = {
  title: string;
  subtitle: string;
  client: string;
  period: string;
  /** Drawn on the card from top to bottom: frontend, API, data. */
  layers: string[];
  hue: number;
  features: string[];
  techStack: string[];
  liveUrl?: string;
};

const projects: Project[] = [
  {
    title: "Hukkup",
    subtitle: "Location-Based Social Discovery Platform",
    client: "Freelance, Demrich Enterprises Pvt. Ltd.",
    period: "Sep 2026 - Present",
    layers: ["Next.js + Flutter", "FastAPI", "PostgreSQL"],
    hue: 95,
    features: [
      "Architected a 4-part platform: FastAPI backend, Next.js website, Next.js admin console and Flutter mobile app (Android/iOS)",
      "Implemented location-based discovery, real-time chat and voice/video calling (WebSockets, LiveKit) and Razorpay subscription payments",
      "Designed the PostgreSQL schema with 100+ Alembic migrations and deployed with Docker on DigitalOcean",
    ],
    techStack: ["Python", "FastAPI", "PostgreSQL", "Next.js", "React", "TypeScript", "Flutter", "LiveKit", "Firebase", "Razorpay", "Docker"],
    liveUrl: "https://hukkup.com",
  },
  {
    title: "ProcureZen",
    subtitle: "Procure-to-Pay (P2P) Procurement Platform",
    client: "Krya Solutions Pvt. Ltd.",
    period: "May 2026 - Dec 2026",
    layers: ["2 Angular portals", "API Gateway", "MySQL"],
    hue: 215,
    features: [
      "Architected a microservices backend in ASP.NET Core with a centralized API Gateway and JWT authentication",
      "Created 2 Angular applications (Admin and User portals) consuming RESTful APIs",
      "Tuned MySQL queries and database objects for faster API responses",
    ],
    techStack: ["ASP.NET Core", "C#", "Angular", "MySQL", "EF Core", "Microservices", "API Gateway", "JWT", "Bootstrap"],
  },
  {
    title: "Swaglio",
    subtitle: "B2B Corporate Gifting Platform",
    client: "Freelance, Content Vision",
    period: "May 2026 - Jul 2026",
    layers: ["3 Angular portals", "ASP.NET Core", "SQL Server"],
    hue: 330,
    features: [
      "Developed RESTful APIs and 3 responsive Angular portals (Customer, Admin and Super Admin)",
      "Implemented JWT-based role access and AI-powered gift recommendations",
      "Deployed on DigitalOcean with Nginx",
    ],
    techStack: ["ASP.NET Core", "C#", "Angular", "SQL Server", "EF Core", "JWT", "DigitalOcean", "Nginx"],
  },
  {
    title: "Gift House Corporate",
    subtitle: "Corporate Gifting E-Commerce Platform",
    client: "Freelance, Content Vision",
    period: "Dec 2025 - Feb 2026",
    layers: ["Angular", "ASP.NET Core", "SQL Server"],
    hue: 45,
    features: [
      "Engineered a corporate gifting e-commerce platform with ASP.NET Core Web API, SQL Server and Angular",
      "Built REST APIs for the product catalog, order management and client workflows",
      "Deployed on DigitalOcean",
    ],
    techStack: ["ASP.NET Core", "Angular", "SQL Server", "DigitalOcean"],
  },
  {
    title: "Billing Software",
    subtitle: "POS & Inventory Management System",
    client: "BridgeLabz Solutions Pvt. Ltd.",
    period: "Mar 2025 - Dec 2025",
    layers: ["Mobile + React", "FastAPI", "PostgreSQL"],
    hue: 165,
    features: [
      "Developed a billing and POS mobile app with a FastAPI and PostgreSQL backend, a React admin panel and Razorpay payments",
      "Implemented inventory, sales tracking and reporting modules",
      "Planned the next phase: a complete ecosystem with online ordering and delivery",
    ],
    techStack: ["Python", "FastAPI", "PostgreSQL", "React", "Firebase", "Razorpay"],
  },
  {
    title: "QuickLinic",
    subtitle: "Digital Rural Health Clinic",
    client: "Freelance, Demrich Enterprises Pvt. Ltd.",
    period: "Aug 2025 - Oct 2025",
    layers: ["Angular", "Booking form", "Email alerts"],
    hue: 190,
    features: [
      "Designed a responsive Angular healthcare website",
      "Added appointment booking with email notifications to the clinic",
    ],
    techStack: ["Angular", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "CodeNudge",
    subtitle: "AI-Powered Mock Interview & Coding Platform",
    client: "BridgeLabz Solutions Pvt. Ltd.",
    period: "Started Aug 2025",
    layers: ["Angular", "ASP.NET Core", "Firebase"],
    hue: 275,
    features: [
      "Built backend APIs following clean architecture principles (MediatR, Repository, Services)",
      "Added real-time result tracking and analytics using SignalR and chart visualizations",
      "Built user authentication, role-based access and dashboards",
    ],
    techStack: [".NET Core", "Angular", "Firebase", "SignalR", "AI"],
  },
  {
    title: "VP Caterers",
    subtitle: "Catering Business Management Web App",
    client: "BridgeLabz Solutions Pvt. Ltd.",
    period: "Feb 2025 - Mar 2025",
    layers: ["Angular", "Firebase Auth", "Firestore"],
    hue: 20,
    features: [
      "Delivered a catering management web app with Angular and Firebase",
      "Built event management, customer reviews and an admin booking dashboard",
    ],
    techStack: ["Angular", "Firebase", "TypeScript", "Bootstrap"],
  },
  {
    title: "Green Data Manager (GDM)",
    subtitle: "Sustainability Data Platform",
    client: "QuickZeal Solutions Pvt. Ltd.",
    period: "Jun 2023 - Dec 2024",
    layers: ["Angular", "ASP.NET Core", "SQL Server"],
    hue: 140,
    features: [
      "Engineered a sustainability data platform with real-time compliance monitoring",
      "Built environmental metrics and regulatory reports",
    ],
    techStack: ["ASP.NET Core", "Angular", "SQL Server", "Azure"],
    liveUrl: "https://www.greensofttech.com/greendata-manager-gdm-software/",
  },
];

function StackCover({ project }: { project: Project }) {
  return (
    <div
      aria-hidden="true"
      className="stack-cover"
      style={{ "--hue": project.hue } as React.CSSProperties}
    >
      <div className="stack-cover-layers">
        {[...project.layers].reverse().map((layer, i) => (
          <span key={layer} style={{ "--level": i } as React.CSSProperties}>
            {layer}
          </span>
        ))}
      </div>
    </div>
  );
}

function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {items.map((tech) => (
        <li key={tech} className="px-3 py-1 bg-primary/10 rounded-full text-xs font-medium">
          {tech}
        </li>
      ))}
    </ul>
  );
}

function LiveLink({ url }: { url: string }) {
  return (
    <Button variant="outline" className="flex-1" asChild>
      <a href={url} target="_blank" rel="noopener noreferrer">
        Visit Site
        <Globe className="h-4 w-4" />
      </a>
    </Button>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              className="stack-card flex flex-col bg-card border border-border rounded-lg overflow-hidden"
            >
              <StackCover project={project} />
              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="font-medium mb-1">{project.subtitle}</p>
                <p className="text-sm text-muted-foreground mb-4">{project.period}</p>
                <p className="text-muted-foreground mb-5 line-clamp-3">{project.features[0]}</p>
                <TechList items={project.techStack.slice(0, 5)} />
                <div className="flex gap-3 mt-auto pt-6">
                  <Button className="flex-1" onClick={() => setSelected(project)}>
                    View Details
                  </Button>
                  {project.liveUrl && <LiveLink url={project.liveUrl} />}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selected && (
            <div className="space-y-5">
              <div>
                <DialogTitle className="text-3xl font-bold mb-1">{selected.title}</DialogTitle>
                <DialogDescription className="text-base">
                  {selected.subtitle}
                  <br />
                  {selected.client} ({selected.period})
                </DialogDescription>
              </div>
              <ul className="list-disc pl-5 space-y-2 marker:text-blue-500">
                {selected.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <TechList items={selected.techStack} />
              {selected.liveUrl && (
                <div className="flex">
                  <LiveLink url={selected.liveUrl} />
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
