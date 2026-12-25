"use client";

import dynamic from "next/dynamic";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";

const StackScene = dynamic(() => import("./StackScene"), { ssr: false });

const enter = "animate-in fade-in slide-in-from-bottom-4 duration-500 motion-reduce:animate-none";

export default function HeroSection() {
  return (
    <section id="home" className="min-h-svh flex items-center relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 relative z-10 grid lg:grid-cols-2 gap-8 items-center">
        <div className="text-center lg:text-left">
          <h1 className={`${enter} text-5xl md:text-6xl xl:text-7xl font-bold mb-4 pb-1 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent`}>
            Kuralarasan R
          </h1>
          <p className={`${enter} text-2xl md:text-3xl font-semibold mb-4`}>
            .NET Full Stack Developer
          </p>
          <p className={`${enter} text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 text-pretty`}>
            I build web applications end to end with ASP.NET Core, Angular and SQL Server. In 3.5
            years I have delivered 8 applications across procurement, e-commerce, healthcare, retail
            and social platforms.
          </p>
          <div className={`${enter} flex flex-wrap gap-3 justify-center lg:justify-start`}>
            <Button size="lg" className="text-base" asChild>
              <a href="#contact">
                <Mail className="h-5 w-5" />
                Get In Touch
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-base" asChild>
              <a href="/resume.pdf" download="Kuralarasan_R_Resume.pdf">
                <Download className="h-5 w-5" />
                Download CV
              </a>
            </Button>
            <Button size="lg" variant="ghost" className="px-3" asChild>
              <a href="https://github.com/kuralarasan1905" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="ghost" className="px-3" asChild>
              <a
                href="https://www.linkedin.com/in/kuralarasan-r-45a1271ab"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
        <div className="h-[360px] sm:h-[440px] lg:h-[600px]" aria-hidden="true">
          <StackScene />
        </div>
      </div>
    </section>
  );
}
