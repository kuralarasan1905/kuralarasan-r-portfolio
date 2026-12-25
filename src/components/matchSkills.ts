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

export type Match = { known: string[]; missing: string[] };

/** Compares the skills a job post names with the resume. Runs in the browser; nothing is sent. */
export function matchJobPost(text: string): Match {
  const named = skills.filter(([, pattern]) => pattern.test(text));
  return {
    known: named.filter((s) => s[2]).map((s) => s[0]),
    missing: named.filter((s) => !s[2]).map((s) => s[0]),
  };
}

export const sampleJobPost =
  "We need a .NET developer with C#, ASP.NET Core, Angular and SQL Server. Microservices, Docker and Azure are a plus. Kubernetes and Redis are nice to have.";
