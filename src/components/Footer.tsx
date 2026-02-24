import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <pre className="text-[10px] md:text-xs text-muted leading-relaxed">
{`┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│  PRODUCTS          LINKS            COMPANY                      │
│`}
        </pre>

        <div className="grid grid-cols-3 gap-6 px-2 py-2">
          <div className="space-y-2">
            <a href="https://furucombo.app" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted hover:text-accent transition-colors">→ furucombo</a>
            <a href="https://protocolink.com" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted hover:text-accent transition-colors">→ protocolink</a>
            <a href="https://www.portus.xyz" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted hover:text-accent transition-colors">→ portus</a>
          </div>

          <div className="space-y-2">
            <a href="https://github.com/dinngo" target="_blank" rel="noopener noreferrer" className="block text-xs text-muted hover:text-accent transition-colors">→ github</a>
          </div>

          <div className="space-y-2">
            <a href="/#about" className="block text-xs text-muted hover:text-accent transition-colors">→ about</a>
            <Link href="/careers" className="block text-xs text-muted hover:text-accent transition-colors">→ careers</Link>
            <a href="mailto:support@dinngo.co" className="block text-xs text-muted hover:text-accent transition-colors">→ contact</a>
          </div>
        </div>

        <pre className="text-[10px] md:text-xs text-muted leading-relaxed">
{`│                                                                  │
└──────────────────────────────────────────────────────────────────┘`}
        </pre>

        <div className="mt-6 text-[10px] text-dim">
          &copy; {new Date().getFullYear()} Dinngo Pte Ltd. All rights reserved.{" "}
          <span className="cursor-blink" />
        </div>
      </div>
    </footer>
  );
}
