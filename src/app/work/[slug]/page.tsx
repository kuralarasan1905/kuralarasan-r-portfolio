import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PurchaseDemo from "@/components/PurchaseDemo";
import ProjectScene from "@/components/ProjectScene";
import SystemDrawing from "@/components/SystemDrawing";
import { projects } from "@/components/projects";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.name}: ${project.what} | Kuralarasan R`;
  return { title, description: project.need, openGraph: { title, description: project.need, images: `/work/${slug}.jpg` } };
}

const wrap = "mx-auto max-w-7xl px-5 sm:px-8 lg:px-10";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const facts = [
    [project.role.startsWith("Freelance") ? "Client" : "Company", project.client],
    ["When", project.period],
    ["My role", project.role],
    ["Built with", project.stack],
  ];

  return (
    <>
      <Navigation />
      <main className="overflow-x-clip">
        <div className={`${wrap} pt-8 lg:pt-12`}>
          <Link href="/#work" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" />
            All projects
          </Link>
          <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[1.45fr_1fr]">
            <div>
              <h1 className="text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{project.name}</h1>
              <p className="mt-6 max-w-2xl text-2xl leading-snug text-pretty">{project.need}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.site && (
                  <Button size="lg" className="h-12 px-6 text-base" asChild>
                    <a href={project.site.url} target="_blank" rel="noopener noreferrer">
                      {project.site.label}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </Button>
                )}
                <Button
                  size="lg"
                  variant={project.site ? "outline" : "default"}
                  className={`h-12 px-6 text-base ${project.site ? "border-foreground bg-transparent" : ""}`}
                  asChild
                >
                  <Link href={`/?about=${slug}#contact`}>Ask for something similar</Link>
                </Button>
              </div>
            </div>
            <dl className="self-start border-b border-border">
              {facts.map(([name, value]) => (
                <div key={name} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-border py-3">
                  <dt className="text-muted-foreground">{name}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-6">
          {project.slug === "procurezen" ? (
            <PurchaseDemo />
          ) : (
            <ProjectScene slug={project.slug} name={project.name} caption={project.scene} />
          )}
        </div>

        {project.shots && (
          <div className={`${wrap} mt-16 space-y-6`}>
            {project.shots.map((shot, i) => (
              <Image
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                width={1440}
                height={900}
                priority={i === 0}
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="h-auto w-full rounded-lg"
              />
            ))}
          </div>
        )}

        <section className="mt-14 bg-white py-16 lg:mt-20 lg:py-24">
          <div className={`${wrap} grid gap-x-16 gap-y-12 lg:grid-cols-2`}>
            <div>
              <h2 className="text-4xl leading-[1.05] lg:text-5xl">What I built</h2>
              <dl className="mt-8 space-y-6">
                {project.details.map(([heading, text]) => (
                  <div key={heading}>
                    <dt className="text-xl font-semibold">{heading}</dt>
                    <dd className="mt-1 max-w-prose text-lg text-pretty">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="text-4xl leading-[1.05] lg:text-5xl">How it fits together</h2>
              <div className="mt-8">
                <SystemDrawing name={project.name} system={project.system} />
              </div>
            </div>
          </div>
        </section>

        <Link href={`/work/${next.slug}`} className="group block py-12 lg:py-16">
          <span className={`${wrap} flex items-center justify-between gap-6`}>
            <span>
              <span className="block text-muted-foreground">Next project</span>
              <span className="mt-1 block text-4xl font-semibold tracking-tight lg:text-5xl">{next.name}</span>
            </span>
            <ArrowRight
              className="size-9 shrink-0 text-primary transition-transform group-hover:translate-x-2 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
