import type { System } from "./SystemDrawing";

type Slug =
  | "procurezen"
  | "hukkup"
  | "swaglio"
  | "gift-house-corporate"
  | "billing-software"
  | "quicklinic"
  | "vp-caterers"
  | "green-data-manager";

export type Project = {
  slug: Slug;
  name: string;
  what: string;
  /** The freelance client, or the company I was employed by. */
  client: string;
  period: string;
  role: string;
  /** Why the software exists, in one sentence. */
  need: string;
  /** Short list for the home page. */
  built: string[];
  /** Full list for the project's own page: heading, then what was done. */
  details: [heading: string, text: string][];
  stack: string;
  system: System;
  /** Only sites that open and work. */
  site?: { url: string; label: string };
  /** Real screens, from public/work. Leave out until there are some. */
  shots?: { src: string; alt: string }[];
  /** What the project's 3D scene shows. Its still picture is public/work/<slug>.jpg. */
  scene: string;
};

export const projects: Project[] = [
  {
    slug: "procurezen",
    name: "ProcureZen",
    what: "Procurement platform",
    client: "Krya Solutions",
    period: "May 2026 to Dec 2026",
    role: ".NET Full Stack Developer",
    need: "Internal procurement teams needed one place to request, approve, receive and pay for purchases.",
    built: [
      "Six modules end to end, which streamlined the purchase-approval workflow",
      "A microservices backend behind one API gateway, with every request signed in",
      "Faster API responses through tuned MySQL queries and stored procedures",
    ],
    details: [
      ["Six modules", "Vendor Management, Purchase Requisition, Approval Workflow, Purchase Order, Goods Receipt and Invoice Management, each delivered end to end."],
      ["One way in", "An ASP.NET Core microservices backend with a central API gateway and JWT sign-in."],
      ["Two portals", "Separate Angular applications for administrators and for the people making requests."],
      ["Speed", "MySQL queries, stored procedures and database objects tuned for faster API responses."],
    ],
    stack: "ASP.NET Core, C#, Angular, MySQL, EF Core, Bootstrap",
    system: {
      clients: ["Admin portal", "User portal"],
      gate: ["API gateway", "JWT sign-in"],
      services: ["Six modules", "Microservices"],
      data: "MySQL",
    },
    scene: "A purchase passes the approval checkpoint",
  },
  {
    slug: "hukkup",
    scene: "One community on the website, in the admin console and on the phone.",
    name: "Hukkup",
    what: "Social discovery platform",
    client: "Demrich Enterprises",
    period: "Sep 2026 to now",
    role: "Freelance Full Stack Developer",
    need: "A location-based community had to work the same on the web, Android and iOS, with staff able to run it.",
    built: [
      "Four connected parts: backend, website, admin console and mobile app",
      "Real-time chat, voice and video calls, and paid subscriptions",
      "A database that has changed safely through 100+ migrations",
    ],
    details: [
      ["Four connected parts", "A FastAPI backend, a Next.js website, a Next.js admin console and a Flutter app for Android and iOS."],
      ["Real-time features", "Location-based discovery, live chat, and voice and video calls with WebSockets and LiveKit."],
      ["Payments", "Paid subscriptions through Razorpay."],
      ["Data and hosting", "A PostgreSQL schema with 100+ Alembic migrations, deployed with Docker on DigitalOcean."],
    ],
    stack: "Python, FastAPI, PostgreSQL, Next.js, TypeScript, Flutter, LiveKit, Firebase, Razorpay, Docker",
    system: {
      clients: ["Website", "Admin console", "Mobile app"],
      gate: ["One backend", "FastAPI"],
      services: ["LiveKit calls", "Razorpay"],
      data: "PostgreSQL",
    },
    site: { url: "https://hukkup.com", label: "Open the live site" },
    shots: [
      { src: "/work/hukkup-discover.jpg", alt: "Hukkup website: Discover Your World, with people, places, events, communities and travel" },
    ],
  },
  {
    slug: "swaglio",
    scene: "The gift box opens and suggests three gifts to choose from.",
    name: "Swaglio",
    what: "Corporate gifting platform",
    client: "Content Vision",
    period: "May 2026 to Jul 2026",
    role: "Freelance Full Stack Developer",
    need: "Customers, staff and owners of a gifting business each needed their own view of the same orders.",
    built: [
      "Three portals: Customer, Admin and Super Admin",
      "Access by role, so each person sees only what their role allows",
      "AI-powered gift recommendations",
    ],
    details: [
      ["Three portals", "Responsive Angular portals for customers, admins and super admins, on shared REST APIs."],
      ["Access by role", "JWT sign-in with role-based access, so each person sees only what their role allows."],
      ["Gift suggestions", "AI-powered recommendations that help customers choose."],
      ["Hosting", "Deployed on DigitalOcean with Nginx."],
    ],
    stack: "ASP.NET Core, C#, Angular, SQL Server, EF Core, Nginx",
    system: {
      clients: ["Customer", "Admin", "Super Admin"],
      gate: ["Role check", "JWT"],
      services: ["REST API", "Gift suggestions"],
      data: "SQL Server",
    },
  },
  {
    slug: "gift-house-corporate",
    scene: "A gift leaves the shelf and goes into a company's order.",
    name: "Gift House Corporate",
    what: "Gifting shop with catalog, orders and client workflows",
    client: "Content Vision",
    period: "Dec 2025 to Feb 2026",
    role: "Freelance Full Stack Developer",
    need: "A corporate gifting company needed an online shop with its catalog, orders and client work in one system.",
    built: [],
    details: [
      ["Online shop", "An Angular storefront for corporate gifting."],
      ["REST APIs", "Product catalog, order management and client workflows in ASP.NET Core Web API."],
      ["Hosting", "Deployed on DigitalOcean."],
    ],
    stack: "ASP.NET Core, Angular, SQL Server",
    system: {
      clients: ["Online shop"],
      gate: ["REST API", "ASP.NET Core"],
      services: ["Product catalog", "Orders"],
      data: "SQL Server",
    },
  },
  {
    slug: "billing-software",
    scene: "Goods are scanned, the receipt prints and the payment arrives.",
    name: "Billing Software",
    what: "Point of sale, inventory and sales reports, with Razorpay payments",
    client: "BridgeLabz Solutions",
    period: "Mar 2025 to Dec 2025",
    role: ".NET Full Stack Developer",
    need: "Shops needed billing, stock and sales reports in one mobile system.",
    built: [],
    details: [
      ["Billing on a phone", "A mobile app for billing and point of sale, with Razorpay payments."],
      ["Stock and sales", "Inventory, sales tracking and reporting modules."],
      ["Admin panel", "A React panel on the same FastAPI and PostgreSQL backend."],
      ["Next phase", "Planned a wider system with online ordering and delivery."],
    ],
    stack: "Python, FastAPI, PostgreSQL, React, Firebase, Razorpay",
    system: {
      clients: ["Mobile app", "Admin panel"],
      gate: ["One backend", "FastAPI"],
      services: ["Stock and sales", "Razorpay"],
      data: "PostgreSQL",
    },
  },
  {
    slug: "quicklinic",
    scene: "A patient books, the day is taken and the clinic gets an email.",
    name: "QuickLinic",
    what: "Clinic website with appointment booking and email alerts",
    client: "Demrich Enterprises",
    period: "Aug 2025 to Oct 2025",
    role: "Freelance Full Stack Developer",
    need: "A rural health clinic needed patients to book appointments online.",
    built: [],
    details: [
      ["Clinic website", "A responsive healthcare website built with Angular."],
      ["Appointment booking", "Patients book online, and the clinic gets an email for each booking."],
    ],
    stack: "Angular, TypeScript, HTML, CSS",
    system: {
      clients: ["Patients"],
      gate: ["Clinic website", "Angular"],
      services: ["Booking form", "Email to clinic"],
    },
  },
  {
    slug: "vp-caterers",
    scene: "Every dish and every event booking, ready to serve.",
    name: "VP Caterers",
    what: "Event bookings, customer reviews and an admin dashboard",
    client: "BridgeLabz Solutions",
    period: "Feb 2025 to Mar 2025",
    role: ".NET Full Stack Developer",
    need: "A catering business needed to manage its events and bookings in one place.",
    built: [],
    details: [
      ["Event management", "Events handled in one web app."],
      ["Customer reviews", "Customers can leave reviews of the service."],
      ["Admin dashboard", "Staff see and manage bookings."],
    ],
    stack: "Angular, Firebase, TypeScript, Bootstrap",
    system: {
      clients: ["Customers", "Admin"],
      gate: ["Web app", "Angular"],
      services: ["Events, reviews", "Bookings"],
      data: "Firebase",
    },
  },
  {
    slug: "green-data-manager",
    scene: "Readings from the plant are measured and checked against the limits.",
    name: "Green Data Manager",
    what: "Compliance monitoring, environmental metrics and regulatory reports",
    client: "QuickZeal Solutions",
    period: "Jun 2023 to Dec 2024",
    role: "Junior Web Developer",
    need: "Companies needed to follow their environmental compliance and report on it.",
    built: [],
    details: [
      ["Compliance monitoring", "Real-time monitoring on a sustainability data platform."],
      ["Metrics and reports", "Environmental metrics and regulatory reports."],
    ],
    stack: "ASP.NET Core, Angular, SQL Server, Azure",
    system: {
      clients: ["Web portal"],
      gate: ["Web API", "ASP.NET Core"],
      services: ["Compliance", "Reports"],
      data: "SQL Server",
    },
    site: { url: "https://www.greensofttech.com/greendata-manager-gdm-software/", label: "Open the product page" },
  },
];
