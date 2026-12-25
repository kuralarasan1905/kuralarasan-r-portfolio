import Link from "next/link";
import { StackScene } from "./DevScenes";

const jobs = [
  {
    company: "Freelance",
    role: "Full Stack Developer",
    period: "Aug 2025 to now",
    text: "Delivered three client projects and now building a fourth, for Demrich Enterprises and Content Vision, from requirements to support.",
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

export default function BackgroundSection() {
  return (
    <section id="experience" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <h2 className="text-4xl leading-[1.05] lg:text-6xl">Where I have worked</h2>
            <ul className="mt-8 border-b border-border lg:mt-10">
              {jobs.map((job) => (
                <li key={job.company} className="grid gap-x-8 gap-y-2 border-t border-border py-6 sm:grid-cols-[14rem_1fr]">
                  <div>
                    <h3 className="text-2xl">{job.company}</h3>
                    <p className="mt-1">{job.role}</p>
                    <p className="text-muted-foreground">{job.period}</p>
                  </div>
                  <p className="text-lg text-pretty">{job.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-lg">
              Hiring for a role?{" "}
              <Link href="/hire" className="inline-block font-semibold text-primary underline underline-offset-4">
                See my skills and check your job post
              </Link>
            </p>
          </div>
          <StackScene />
        </div>
      </div>
    </section>
  );
}
