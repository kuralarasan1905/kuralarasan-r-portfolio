const education = [
  {
    degree: "Bachelor of Engineering (CSE)",
    institution: "Priyadarshini Engineering College",
    university: "Anna University",
    period: "08/2018 - 05/2022",
    location: "Tamil Nadu",
  },
  {
    degree: "HSC",
    institution: "Vaani Matric School",
    period: "2017 - 2018",
    location: "Vaniyambadi",
  },
];

const certifications = [
  {
    title: "Python Developer",
    institution: "Besant Technologies",
  },
  {
    title: "AWS Cloud Practitioner (course)",
    institution: "GeeksforGeeks",
  },
];

const projects = [
  {
    title: "Systematic IP Tracing of Participants in Academic Session",
    period: "02/2022 - 05/2022",
    description: "A project that involves analyzing IP addresses in academic sessions to ensure security.",
  },
];

const label = "text-lg font-bold";

export default function EducationSection() {
  return (
    <section id="education" className="scroll-mt-28 pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">Education</h2>
        <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-6">
            {education.map((edu) => (
              <div key={edu.degree}>
                <h3 className={label}>{edu.degree}</h3>
                <p>{[edu.institution, edu.university].filter(Boolean).join(", ")}</p>
                <p className="text-muted-foreground">
                  {edu.period}, {edu.location}
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-6">
            {certifications.map((cert) => (
              <div key={cert.title}>
                <h3 className={label}>{cert.title}</h3>
                <p>{cert.institution}</p>
                <p className="text-muted-foreground">Course completed</p>
              </div>
            ))}
          </div>
          {projects.map((project) => (
            <div key={project.title}>
              <h3 className={label}>{project.title}</h3>
              <p>Final-year project, {project.period}</p>
              <p className="mt-1 text-muted-foreground text-pretty">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
