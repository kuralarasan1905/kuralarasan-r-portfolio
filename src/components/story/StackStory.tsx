"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import AskAgent from "./AskAgent";
import { pageColors } from "./theme";

const StoryScene = dynamic(() => import("./StoryScene"), { ssr: false });

const chapters = [
  {
    title: "Your request starts on a screen",
    intro: "Portals, websites and mobile apps that people use to get their work done.",
    work: [
      ["Hukkup", "A Next.js website, a Next.js admin console and a Flutter app for Android and iOS."],
      ["Swaglio", "Three responsive Angular portals: Customer, Admin and Super Admin."],
      ["ProcureZen", "Two Angular applications, one for admins and one for users."],
    ],
  },
  {
    title: "The API decides what happens",
    intro: "Rules, permissions and real-time messages, mostly in ASP.NET Core and FastAPI.",
    work: [
      ["ProcureZen", "Microservices behind a central API Gateway, secured with JWT."],
      ["Hukkup", "Real-time chat, voice and video calls, and Razorpay subscription payments."],
      ["BridgeLabz dashboards", "Live result tracking with SignalR, replacing manual reports."],
    ],
  },
  {
    title: "The data has to be right",
    intro: "Schemas, queries and migrations in SQL Server, PostgreSQL and MySQL.",
    work: [
      ["Hukkup", "A PostgreSQL schema with 100+ Alembic migrations."],
      ["ProcureZen", "Tuned MySQL queries and stored procedures for faster API responses."],
      ["QuickZeal", "Legacy data moved to ASP.NET Core with full data integrity."],
    ],
  },
];

const heading = "font-[family-name:var(--font-display)] font-extrabold tracking-tight text-balance";
const section = "flex min-h-[82svh] lg:min-h-svh flex-col justify-center py-14";

export default function StackStory() {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [chapter, setChapter] = useState<number | null>(null);
  const [lit, setLit] = useState<number[]>([]);

  useEffect(() => {
    const sections = root.current!.querySelectorAll<HTMLElement>("[data-chapter]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const value = (entry.target as HTMLElement).dataset.chapter;
          setChapter(value === "" ? null : Number(value));
        }
      },
      { rootMargin: "-55% 0px -44% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    const onScroll = () => {
      const { top, height } = root.current!.getBoundingClientRect();
      progress.current = Math.min(1, Math.max(0, -top / (height - window.innerHeight)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      id="home"
      ref={root}
      data-story
      className="relative text-[#1c1530] transition-colors duration-700 motion-reduce:transition-none"
      style={{ backgroundColor: chapter === null ? pageColors.neutral : pageColors.layers[chapter] }}
    >
      <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-2 lg:gap-10 lg:px-10">
        <div
          aria-hidden="true"
          className="sticky top-0 z-10 h-[42svh] pt-12 bg-inherit transition-colors duration-700 motion-reduce:transition-none lg:order-2 lg:h-svh lg:w-[calc(50vw-20px)] lg:pt-0"
          style={{ backgroundColor: chapter === null ? pageColors.neutral : pageColors.layers[chapter] }}
        >
          <StoryScene chapter={chapter} lit={lit} progress={progress} />
        </div>

        <div className="px-5 sm:px-8 lg:px-0">
          <section data-chapter="" className="flex min-h-[58svh] flex-col justify-center pb-14 pt-4 lg:min-h-svh lg:py-14">
            <p className="text-lg font-semibold">Kuralarasan R, .NET full stack developer in Chennai</p>
            <h1 className={`${heading} mb-8 mt-3 text-5xl leading-[0.98] sm:text-6xl xl:text-7xl`}>
              I build every layer of your app
            </h1>
            <AskAgent onAnswer={setLit} />
          </section>

          {chapters.map((c, i) => (
            <section key={c.title} data-chapter={i} className={section}>
              <h2 className={`${heading} text-4xl leading-[1.02] sm:text-5xl xl:text-6xl`}>{c.title}</h2>
              <p className="mt-5 max-w-lg text-lg text-pretty">{c.intro}</p>
              <dl className="mt-8 max-w-xl divide-y-2 divide-[#1c1530]/15 border-y-2 border-[#1c1530]/15">
                {c.work.map(([name, text]) => (
                  <div key={name} className="py-4">
                    <dt className="text-xl font-bold">{name}</dt>
                    <dd className="mt-0.5 text-pretty">{text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}

        </div>
      </div>
    </div>
  );
}
