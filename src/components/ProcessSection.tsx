import Image from "next/image";

const steps = [
  ["Requirements", "You explain the work in your own words. I write down what the software must do, and we agree on it before I build."],
  ["Development", "You see working screens as they are ready. Sign-in and access by role are built in from the start."],
  ["Deployment", "I put it on a live server with Docker and Nginx, on DigitalOcean or the cloud you already use."],
  ["Support", "I stay after launch: I fix what breaks, tune what is slow and add what you need next."],
];

export default function ProcessSection() {
  return (
    <section id="process" className="bg-[#0d2b22] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-x-16 gap-y-10 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="max-w-3xl text-4xl leading-[1.05] lg:text-6xl">You talk to the person who builds it</h2>
            <p className="mt-6 max-w-2xl text-lg text-white/80 text-pretty">
              I am Kuralarasan, a full stack developer in Chennai. I have worked on software for procurement, gifting,
              healthcare, retail and catering.
            </p>
            <p className="mt-4 max-w-2xl text-lg text-white/80 text-pretty">
              On freelance projects I handle all four stages myself. Nothing gets lost between a sales team, a manager
              and a developer.
            </p>
          </div>
          <Image
            src="/kuralarasan.jpg"
            alt="Kuralarasan R"
            width={440}
            height={480}
            sizes="(min-width: 1024px) 320px, 256px"
            className="h-auto w-64 rounded-lg lg:w-80"
          />
        </div>
        <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([name, text]) => (
            <li key={name} className="border-t border-white/30 pt-5">
              <h3 className="text-2xl">{name}</h3>
              <p className="mt-3 text-white/80 text-pretty">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
