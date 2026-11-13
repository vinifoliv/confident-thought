"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame } from "lucide-react";

const links = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
];

export function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" || pathname.startsWith("/posts") : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:gap-6 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 sm:gap-3">
          <span className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-primary transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-accent-soft sm:size-10">
            <Flame className="size-4" strokeWidth={1.75} aria-hidden />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              confident thought
            </span>
            <span className="mt-1.5 hidden font-sans text-[9px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:block">
              um lar para ideias
            </span>
          </span>
        </Link>

        <nav aria-label="Menu de navegação" className="flex items-center gap-1 sm:gap-1.5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded-full px-3 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 sm:px-4 sm:text-[11px] sm:tracking-[0.18em] ${
                isActive(link.href)
                  ? "bg-accent-soft text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              } ${link.href === "/" ? "hidden sm:inline-flex" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
