import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SystemDrawing from "./SystemDrawing";
import { projects } from "./projects";
import { Button } from "./ui/button";

const main = projects.slice(0, 3);
const others = projects.slice(3);

export default function WorkSection() {
  return (
    <section id="work" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="max-w-3xl text-4xl leading-[1.05] lg:text-6xl">Three systems, and how each one is put together</h2>

        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {main.map((p) => (
            <article key={p.slug} className="grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className="text-4xl lg:text-5xl">
                  <Link href={`/work/${p.slug}`} className="decoration-2 underline-offset-8 hover:underline">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-2 text-lg">{p.what}</p>
                <p className="text-muted-foreground">
                  {p.client}, {p.period}
                </p>
                <p className="mt-6 max-w-prose text-xl leading-snug text-pretty">{p.need}</p>
                <h4 className="mt-6 font-semibold">What I built</h4>
                <ul className="mt-2 max-w-prose list-disc space-y-1.5 pl-5 text-pretty marker:text-primary">
                  {p.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href={`/work/${p.slug}`}>See {p.name} in detail</Link>
                  </Button>
                  {p.site && (
                    <Button variant="outline" className="border-foreground bg-transparent" asChild>
                      <a href={p.site.url} target="_blank" rel="noopener noreferrer">
                        {p.site.label}
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
              <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" className="block">
                <SystemDrawing name={p.name} system={p.system} />
              </Link>
            </article>
          ))}
        </div>

        <h3 className="mt-24 text-3xl lg:mt-32 lg:text-4xl">Five more delivered</h3>
        <ul className="mt-8 border-b border-border">
          {others.map((p) => (
            <li key={p.slug} className="border-t border-border">
              <Link
                href={`/work/${p.slug}`}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-1 py-5 transition-colors hover:bg-background lg:grid-cols-[1.1fr_1.9fr_1fr_auto] lg:px-4"
              >
                <h4 className="text-lg font-semibold">{p.name}</h4>
                <p className="col-start-1 text-pretty lg:col-start-auto">{p.what}</p>
                <p className="col-start-1 text-muted-foreground lg:col-start-auto">{p.client}</p>
                <ArrowRight
                  aria-hidden="true"
                  className="col-start-2 row-span-3 row-start-1 size-5 text-primary transition-transform group-hover:translate-x-1 motion-reduce:transition-none lg:col-start-auto lg:row-span-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
