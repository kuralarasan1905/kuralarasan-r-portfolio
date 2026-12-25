import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import JobMatch from "@/components/JobMatch";
import { Button } from "@/components/ui/button";

const title = "Hire Kuralarasan R, .NET full stack developer in Chennai";
const description = "Skills, education and CV, and a quick check of your job post against my resume.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: "/share.jpg" },
};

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

export default function HirePage() {
  return (
    <>
      <Navigation />
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-10 lg:pb-28 lg:pt-14">
        <h1 className="max-w-3xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">Hiring for a role?</h1>
        <p className="mt-6 max-w-2xl text-lg text-pretty">
          I am a .NET full stack developer in Chennai with 3.5 years of experience. Here is what I work with, and a quick
          way to check it against your job post.
        </p>
        <Button size="lg" className="mt-8 h-12 px-6 text-base" asChild>
          <a href="/resume.pdf" download="Kuralarasan_R_Resume.pdf">
            Download CV
          </a>
        </Button>
        <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl">What I work with</h2>
            <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {skills.map(([name, list]) => (
                <div key={name}>
                  <dt className="font-semibold">{name}</dt>
                  <dd className="mt-1 text-muted-foreground text-pretty">{list}</dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-14 text-3xl">Education</h2>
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
      </main>
      <Footer />
    </>
  );
}
