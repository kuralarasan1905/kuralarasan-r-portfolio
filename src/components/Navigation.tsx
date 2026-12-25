"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const links = [
  ["Work", "#work"],
  ["How I work", "#process"],
  ["Experience", "#experience"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#home" className="text-lg font-semibold tracking-tight">
          Kuralarasan R
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map(([name, href]) => (
            <a key={href} href={href} className="underline-offset-8 hover:underline">
              {name}
            </a>
          ))}
          <a href="/resume.pdf" download="Kuralarasan_R_Resume.pdf" className="underline-offset-8 hover:underline">
            Download CV
          </a>
          <Button asChild>
            <a href="#contact">Discuss a project</a>
          </Button>
        </nav>
        <div className="flex items-center gap-1 md:hidden">
          <Button size="sm" asChild>
            <a href="#contact">Discuss a project</a>
          </Button>
          <Button variant="ghost" size="icon" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav aria-label="Main" className="border-t border-border px-5 py-3 md:hidden">
          {links.map(([name, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-3 text-lg">
              {name}
            </a>
          ))}
          <a href="/resume.pdf" download="Kuralarasan_R_Resume.pdf" className="block py-3 text-lg">
            Download CV
          </a>
        </nav>
      )}
    </header>
  );
}
