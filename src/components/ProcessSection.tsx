import Image from "next/image";
import BuilderDemo from "./BuilderDemo";

export default function ProcessSection() {
  return (
    <section id="process" className="bg-[#0d2b22] py-16 text-white lg:py-24">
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
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 256px, 100vw"
            className="aspect-[4/3] w-full rounded-lg object-cover object-[50%_20%] md:aspect-auto md:w-64 lg:w-80"
          />
        </div>
        <BuilderDemo />
      </div>
    </section>
  );
}
