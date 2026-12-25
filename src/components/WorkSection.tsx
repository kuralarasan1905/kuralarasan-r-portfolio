import { ArrowUpRight } from "lucide-react";
import SystemDrawing, { type System } from "./SystemDrawing";

type Case = {
  name: string;
  what: string;
  client: string;
  need: string;
  built: string[];
  stack: string;
  system: System;
  url?: string;
};

const cases: Case[] = [
  {
    name: "ProcureZen",
    what: "Procurement platform",
    client: "Krya Solutions, May 2026 to Dec 2026",
    need: "Internal procurement teams needed one place to request, approve, receive and pay for purchases.",
    built: [
      "Six modules end to end, which streamlined the purchase-approval workflow",
      "A microservices backend behind one API gateway, with every request signed in",
      "Faster API responses through tuned MySQL queries and stored procedures",
    ],
    stack: "ASP.NET Core, C#, Angular, MySQL, EF Core",
    system: {
      clients: ["Admin portal", "User portal"],
      gate: ["API gateway", "JWT sign-in"],
      services: ["Six modules", "Microservices"],
      data: "MySQL",
    },
  },
  {
    name: "Hukkup",
    what: "Social discovery platform",
    client: "Demrich Enterprises, Sep 2026 to now",
    need: "A location-based community had to work the same on the web, Android and iOS, with staff able to run it.",
    built: [
      "Four connected parts: backend, website, admin console and mobile app",
      "Real-time chat, voice and video calls, and paid subscriptions",
      "A database that has changed safely through 100+ migrations",
    ],
    stack: "FastAPI, PostgreSQL, Next.js, Flutter, LiveKit, Razorpay, Docker",
    system: {
      clients: ["Website", "Admin console", "Mobile app"],
      gate: ["One backend", "FastAPI"],
      services: ["LiveKit calls", "Razorpay"],
      data: "PostgreSQL",
    },
    url: "https://hukkup.com",
  },
  {
    name: "Swaglio",
    what: "Corporate gifting platform",
    client: "Content Vision, May 2026 to Jul 2026",
    need: "Customers, staff and owners of a gifting business each needed their own view of the same orders.",
    built: [
      "Three portals: Customer, Admin and Super Admin",
      "Access by role, so each person sees only what their role allows",
      "AI-powered gift recommendations",
    ],
    stack: "ASP.NET Core, C#, Angular, SQL Server, Nginx on DigitalOcean",
    system: {
      clients: ["Customer", "Admin", "Super Admin"],
      gate: ["Role check", "JWT"],
      services: ["REST API", "Gift suggestions"],
      data: "SQL Server",
    },
  },
];

const others = [
  ["Gift House Corporate", "Gifting shop with catalog, orders and client workflows", "Content Vision", "ASP.NET Core, Angular, SQL Server"],
  ["Billing Software", "Point of sale, inventory and sales reports, with Razorpay payments", "BridgeLabz Solutions", "FastAPI, PostgreSQL, React"],
  ["QuickLinic", "Clinic website with appointment booking and email alerts", "Demrich Enterprises", "Angular, TypeScript"],
  ["VP Caterers", "Event bookings, customer reviews and an admin dashboard", "BridgeLabz Solutions", "Angular, Firebase"],
  ["Green Data Manager", "Compliance monitoring, environmental metrics and regulatory reports", "QuickZeal Solutions", "ASP.NET Core, Angular, SQL Server"],
];

export default function WorkSection() {
  return (
    <section id="work" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="max-w-3xl text-4xl leading-[1.05] lg:text-6xl">Three systems, and how each one is put together</h2>

        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {cases.map((c) => (
            <article key={c.name} className="grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className="text-4xl lg:text-5xl">{c.name}</h3>
                <p className="mt-2 text-lg">{c.what}</p>
                <p className="text-muted-foreground">{c.client}</p>
                <p className="mt-6 max-w-prose text-xl leading-snug text-pretty">{c.need}</p>
                <h4 className="mt-6 font-semibold">What I built</h4>
                <ul className="mt-2 max-w-prose list-disc space-y-1.5 pl-5 text-pretty marker:text-primary">
                  {c.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="mt-5 text-muted-foreground">{c.stack}</p>
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4"
                  >
                    Open the live site
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
              <SystemDrawing name={c.name} system={c.system} />
            </article>
          ))}
        </div>

        <h3 className="mt-24 text-3xl lg:mt-32 lg:text-4xl">Five more delivered</h3>
        <ul className="mt-8 border-b border-border">
          {others.map(([name, what, client, stack]) => (
            <li key={name} className="grid gap-x-8 gap-y-1 border-t border-border py-5 lg:grid-cols-[1fr_1.7fr_1fr_1.2fr]">
              <h4 className="text-lg font-semibold">{name}</h4>
              <p className="text-pretty">{what}</p>
              <p className="text-muted-foreground">{client}</p>
              <p className="text-muted-foreground">{stack}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
