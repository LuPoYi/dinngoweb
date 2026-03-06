"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-accent glow font-bold text-base">
          [DINNGO_LABS]
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="/#products" className="text-sm text-muted hover:text-accent transition-colors">/products</a>
          <a href="/#about" className="text-sm text-muted hover:text-accent transition-colors">/about</a>
          <a href="/#mission" className="text-sm text-muted hover:text-accent transition-colors">/mission</a>
          <Link href="/careers" className="text-sm text-muted hover:text-accent transition-colors">/careers</Link>
          <a href="https://github.com/dinngo" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-accent transition-colors">/github</a>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} className="text-sm text-muted hover:text-accent" aria-label="Toggle menu">
            {open ? "[x]" : "[=]"}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-4">
          <a href="/#products" onClick={() => setOpen(false)} className="text-sm text-muted hover:text-accent">/products</a>
          <a href="/#about" onClick={() => setOpen(false)} className="text-sm text-muted hover:text-accent">/about</a>
          <a href="/#mission" onClick={() => setOpen(false)} className="text-sm text-muted hover:text-accent">/mission</a>
          <Link href="/careers" onClick={() => setOpen(false)} className="text-sm text-muted hover:text-accent">/careers</Link>
          <a href="https://github.com/dinngo" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-accent">/github</a>
        </div>
      )}
    </nav>
  );
}
