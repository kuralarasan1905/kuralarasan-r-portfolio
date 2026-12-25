"use client";

import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold mb-2">
              Kuralarasan R
            </h3>
            <p className="text-white/75 text-sm">
              .NET Full Stack Developer
            </p>
          </div>

          <div className="flex gap-6">
            <a
              href="https://www.linkedin.com/in/kuralarasan-r-45a1271ab"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5 text-white" />
            </a>
            <a
              href="https://github.com/kuralarasan1905"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5 text-white" />
            </a>
            <a
              href="mailto:kuralarasan1905@gmail.com"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5 text-white" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/20 text-center">
          <p className="text-white/75 text-sm">
            © {currentYear} Kuralarasan R. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}