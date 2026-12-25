import { layerColors } from "./story/theme";

const layers = [
  {
    name: "Frontend",
    color: layerColors[0],
    groups: [["", "Angular, React, Next.js, Bootstrap, Tailwind CSS, Responsive Web Design, Flutter, Riverpod"]],
  },
  {
    name: "API",
    color: layerColors[1],
    groups: [
      ["", "ASP.NET Core, Web API, RESTful APIs, Entity Framework Core, LINQ, MediatR, SignalR, FastAPI, Microservices, API Gateway"],
      ["Security and integrations", "JWT Authentication, Role-Based Access Control, Razorpay, LiveKit, WebSockets, Firebase Cloud Messaging, Google Maps API"],
    ],
  },
  {
    name: "Data",
    color: layerColors[2],
    groups: [["", "SQL Server, MySQL, PostgreSQL, Firebase, SQLAlchemy, Alembic, Stored Procedures, Query Optimization, Data Migration"]],
  },
  {
    name: "Under it all",
    color: "#1c1530",
    groups: [
      ["Languages", "C#, Python, TypeScript, JavaScript, SQL, HTML5, CSS3"],
      ["Practices", "Clean Architecture, OOP, Design Patterns, Dependency Injection, Unit Testing, Agile/Scrum, SDLC"],
      ["Cloud and DevOps", "Azure, AWS, DigitalOcean, Docker, Nginx, Caddy, Git, GitHub"],
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">What I use on each layer</h2>
        <div className="mt-14">
          {layers.map((layer, i) => (
            <div
              key={layer.name}
              className={`relative grid gap-x-10 gap-y-4 rounded-t-[2rem] px-6 pb-16 pt-8 sm:px-10 lg:grid-cols-[1fr_2fr] lg:pb-20 lg:pt-10 ${i > 0 ? "-mt-8" : ""} ${i === 3 ? "rounded-b-[2rem] text-white" : ""}`}
              style={{ backgroundColor: layer.color }}
            >
              <h3 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight lg:text-5xl">
                {layer.name}
              </h3>
              <div className="space-y-5 text-xl font-medium leading-relaxed text-pretty lg:text-2xl lg:leading-relaxed">
                {layer.groups.map(([title, skills]) => (
                  <div key={skills}>
                    {title && <h4 className="text-base font-semibold opacity-80">{title}</h4>}
                    <p>{skills}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
