/**
 * Prepared answers, matched by keyword. Every statement comes from the resume.
 * No AI model is involved yet, and the page says so.
 */
export const FRONTEND = 0;
export const API = 1;
export const DATA = 2;

export type Answer = { text: string; projects: string[]; layers: number[] };

const topics: { match: RegExp; answer: Answer }[] = [
  {
    match: /pay(ment|ments|ing)?\b|razorpay|checkout|subscription|billing/i,
    answer: {
      text: "Yes, in two projects. Hukkup takes subscription payments through Razorpay, and the Billing Software POS app takes Razorpay payments with a FastAPI and PostgreSQL backend.",
      projects: ["Hukkup", "Billing Software"],
      layers: [API],
    },
  },
  {
    match: /micro-?services?|gateway|architect/i,
    answer: {
      text: "Yes. ProcureZen, a Procure-to-Pay platform at Krya Solutions, runs on ASP.NET Core microservices behind a central API Gateway with JWT authentication. At BridgeLabz, Kuralarasan built APIs with clean architecture using MediatR, repositories and services.",
      projects: ["ProcureZen"],
      layers: [API],
    },
  },
  {
    match: /real-?time|chat|call(s|ing)?\b|websocket|signalr|video|live\b/i,
    answer: {
      text: "Hukkup has real-time chat plus voice and video calling, built with WebSockets and LiveKit. At BridgeLabz, SignalR powers live result tracking and analytics dashboards that replaced manual reporting.",
      projects: ["Hukkup"],
      layers: [FRONTEND, API],
    },
  },
  {
    match: /\bai\b|machine learning|recommend|llm/i,
    answer: {
      text: "Swaglio, a B2B gifting platform, includes AI-powered gift recommendations alongside JWT-based role access.",
      projects: ["Swaglio"],
      layers: [API],
    },
  },
  {
    match: /mobile|flutter|android|ios\b|\bapps?\b/i,
    answer: {
      text: "Yes. Hukkup has a Flutter app for Android and iOS, and the Billing Software project includes a mobile POS app for billing, inventory and sales.",
      projects: ["Hukkup", "Billing Software"],
      layers: [FRONTEND],
    },
  },
  {
    match: /database|\bsql\b|postgres|mysql|quer(y|ies)|migrat/i,
    answer: {
      text: "Kuralarasan designed Hukkup's PostgreSQL schema with 100+ Alembic migrations, tuned MySQL queries and stored procedures for ProcureZen, and moved legacy data to ASP.NET Core at QuickZeal with full data integrity.",
      projects: ["Hukkup", "ProcureZen"],
      layers: [DATA],
    },
  },
  {
    match: /angular|react|front-?end|next\.?js|\bui\b/i,
    answer: {
      text: "Angular is the main one: 2 applications for ProcureZen and 3 portals for Swaglio. Hukkup's website and admin console use Next.js and React.",
      projects: ["ProcureZen", "Swaglio", "Hukkup"],
      layers: [FRONTEND],
    },
  },
  {
    match: /cloud|deploy|docker|devops|azure|aws|host/i,
    answer: {
      text: "Hukkup is deployed with Docker on DigitalOcean, and Swaglio runs on DigitalOcean with Nginx. Azure and AWS are also on the resume as skills.",
      projects: ["Hukkup", "Swaglio"],
      layers: [API, DATA],
    },
  },
  {
    match: /now\b|current|latest|recent/i,
    answer: {
      text: "Hukkup, since September 2026. It is a location-based social platform in four parts: a FastAPI backend, a Next.js website, a Next.js admin console and a Flutter app.",
      projects: ["Hukkup"],
      layers: [FRONTEND, API, DATA],
    },
  },
  {
    match: /experience|years|compan(y|ies)|worked/i,
    answer: {
      text: "3.5 years: QuickZeal Solutions, then BridgeLabz Solutions, then Krya Solutions, with freelance client work alongside since August 2025.",
      projects: [],
      layers: [FRONTEND, API, DATA],
    },
  },
];

/** Skills a job post may name. The ones marked true are on the resume. */
const skills: [name: string, pattern: RegExp, known: boolean][] = [
  ["ASP.NET Core", /asp\.?net|\.net( core)?\b/i, true],
  ["C#", /c#/i, true],
  ["Python", /python/i, true],
  ["TypeScript", /typescript/i, true],
  ["Angular", /angular/i, true],
  ["React", /react(?! native)/i, true],
  ["Next.js", /next\.?js/i, true],
  ["Flutter", /flutter/i, true],
  ["Entity Framework", /entity framework|ef core/i, true],
  ["FastAPI", /fastapi/i, true],
  ["REST APIs", /\brest(ful)?\b/i, true],
  ["Microservices", /micro-?services?/i, true],
  ["SignalR", /signalr/i, true],
  ["SQL Server", /sql server|mssql/i, true],
  ["PostgreSQL", /postgres/i, true],
  ["MySQL", /mysql/i, true],
  ["Docker", /docker/i, true],
  ["Azure", /azure/i, true],
  ["AWS", /\baws\b/i, true],
  ["Unit testing", /unit test/i, true],
  ["Agile", /agile|scrum/i, true],
  ["Kubernetes", /kubernetes|\bk8s\b/i, false],
  ["Java", /\bjava\b/i, false],
  ["Spring Boot", /spring boot/i, false],
  ["Node.js", /node\.?js/i, false],
  ["Vue", /\bvue/i, false],
  ["React Native", /react native/i, false],
  ["Go", /\bgolang\b/i, false],
  ["PHP", /\bphp\b/i, false],
  ["MongoDB", /mongo/i, false],
  ["Redis", /redis/i, false],
  ["Kafka", /kafka/i, false],
  ["RabbitMQ", /rabbitmq/i, false],
  ["GraphQL", /graphql/i, false],
  ["Terraform", /terraform/i, false],
];

function matchJobPost(text: string): Answer | null {
  const named = skills.filter(([, pattern]) => pattern.test(text));
  if (named.length < 3) return null;
  const known = named.filter((s) => s[2]).map((s) => s[0]);
  const missing = named.filter((s) => !s[2]).map((s) => s[0]);
  const found = known.length
    ? `This job post names ${named.length} skills I recognise, and ${known.length} are on the resume: ${known.join(", ")}.`
    : `This job post names ${named.length} skills I recognise, and none are on the resume.`;
  return {
    text: missing.length ? `${found} Not on the resume: ${missing.join(", ")}.` : found,
    projects: [],
    layers: [FRONTEND, API, DATA],
  };
}

export function answer(question: string): Answer {
  return (
    matchJobPost(question) ??
    topics.find((t) => t.match.test(question))?.answer ?? {
      text: "I don't have an answer for that, and I won't guess. Email kuralarasan1905@gmail.com to ask directly.",
      projects: [],
      layers: [],
    }
  );
}

export const suggestions = [
  "Have you built payment systems?",
  "Do you know microservices?",
  "Any real-time features?",
  "What are you working on now?",
];

export const sampleJobPost =
  "We need a .NET developer with C#, ASP.NET Core, Angular and SQL Server. Microservices, Docker and Azure are a plus. Kubernetes and Redis are nice to have.";
