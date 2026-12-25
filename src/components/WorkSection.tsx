import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "./projects";
import { Button } from "./ui/button";

const main = projects.slice(0, 3);
const others = projects.slice(3);

/** A still from the project's 3D scene. The heading next to it is the link people read. */
function Picture({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <Link href={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-lg bg-background">
      <Image
        src={`/work/${project.slug}.jpg`}
        alt=""
        width={1440}
        height={810}
        sizes={sizes}
        className="h-auto w-full transition-transform duration-500 ease-out hover:scale-[1.03] motion-reduce:transition-none"
      />
    </Link>
  );
}

export default function WorkSection() {
  return (
    <section id="work" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="max-w-3xl text-4xl leading-[1.05] lg:text-6xl">Three systems I have built for real businesses</h2>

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
              <Picture project={p} sizes="(min-width: 1024px) 50vw, 100vw" />
            </article>
          ))}
        </div>

        <h3 className="mt-24 text-3xl lg:mt-32 lg:text-4xl">Five more delivered</h3>
        <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {others.map((p, i) => (
            <li key={p.slug} className={`group relative ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
              <Picture project={p} sizes="(min-width: 640px) 50vw, 100vw" />
              <h4 className="mt-4 text-2xl font-semibold tracking-tight">
                <Link href={`/work/${p.slug}`} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">
                  {p.name}
                </Link>
              </h4>
              <p className="mt-1 text-pretty">{p.what}</p>
              <p className="text-muted-foreground">{p.client}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
