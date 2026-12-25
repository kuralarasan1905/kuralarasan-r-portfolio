"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const links = [
  ["Work", "/#work"],
  ["How I work", "/#process"],
  ["Experience", "/#experience"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Kuralarasan R
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 md:flex lg:gap-8">
          {links.map(([name, href]) => (
            <Link key={href} href={href} className="underline-offset-8 hover:underline">
              {name}
            </Link>
          ))}
          <a href="/resume.pdf" download="Kuralarasan_R_Resume.pdf" className="underline-offset-8 hover:underline">
            Download CV
          </a>
          <Button asChild>
            <Link href="/#contact">Discuss a project</Link>
          </Button>
        </nav>
        <div className="flex items-center gap-1 md:hidden">
          <Button size="sm" asChild>
            <Link href="/#contact">Discuss a project</Link>
          </Button>
          <Button variant="ghost" size="icon" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav aria-label="Main" className="border-t border-border px-5 py-3 md:hidden">
          {links.map(([name, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block py-3 text-lg">
              {name}
            </Link>
          ))}
          <a href="/resume.pdf" download="Kuralarasan_R_Resume.pdf" className="block py-3 text-lg">
            Download CV
          </a>
        </nav>
      )}
    </header>
  );
}
