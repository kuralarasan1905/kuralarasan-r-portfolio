"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "./projects";
import { Button } from "./ui/button";

/** What a client would say, and the project that shows it has been done before. */
const needs = [
  ["Control what we buy", "procurezen"],
  ["Billing and stock", "billing-software"],
  ["Sell and take orders online", "swaglio"],
  ["Appointments and bookings", "quicklinic"],
  ["A mobile app for our users", "hukkup"],
  ["Reports and compliance", "green-data-manager"],
] as const;

export default function NeedPicker() {
  const [slug, setSlug] = useState<string>(needs[0][1]);
  const project = projects.find((p) => p.slug === slug)!;
  return (
    <section id="needs" className="bg-[#dfe8e3] py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:px-10">
        <div>
          <h2 className="text-4xl leading-[1.05] lg:text-5xl">What does your business need?</h2>
          <p className="mt-4 text-lg text-pretty">Pick the closest one and see where I have done it before.</p>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap" role="group" aria-label="Business needs">
            {needs.map(([need, target]) => (
              <button
                key={target}
                type="button"
                aria-pressed={slug === target}
                onClick={() => setSlug(target)}
                className={`min-h-11 rounded-md border px-3 py-2 text-left leading-snug font-medium transition-colors ${
                  slug === target ? "border-primary bg-primary text-white" : "border-foreground/40 bg-white hover:border-foreground"
                }`}
              >
                {need}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-lg bg-white">
          <Image src={`/work/${slug}.jpg`} alt="" width={1440} height={810} sizes="(min-width: 1024px) 50vw, 100vw" className="hidden aspect-[16/8] w-full bg-background object-cover sm:block" />
          <div className="p-5 sm:p-7" aria-live="polite">
            <h3 className="text-2xl">{project.name}</h3>
            <p className="mt-2 text-lg text-pretty lg:min-h-14">{project.need}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button className="h-11 px-5 text-base" asChild>
                <Link href={`/?about=${slug}#contact`}>Ask for something similar</Link>
              </Button>
              <Button variant="outline" className="h-11 border-foreground bg-transparent px-5 text-base" asChild>
                <Link href={`/work/${slug}`}>See how it was built</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
