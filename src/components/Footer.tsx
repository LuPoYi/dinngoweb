import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="border border-border bg-card-bg card overflow-hidden font-mono">
          <div className="px-6 py-4 border-b border-border">
            <div className="hidden md:grid grid-cols-3 gap-6 text-xs text-dim">
              <span>PRODUCTS</span>
              <span>LINKS</span>
              <span>COMPANY</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 px-6 py-5">
            <div className="space-y-2.5">
              <a href="https://furucombo.app" target="_blank" rel="noopener noreferrer" className="block text-base text-muted hover:text-accent transition-colors">→ furucombo</a>
              <a href="https://protocolink.com" target="_blank" rel="noopener noreferrer" className="block text-base text-muted hover:text-accent transition-colors">→ protocolink</a>
              <a href="https://www.portus.xyz" target="_blank" rel="noopener noreferrer" className="block text-base text-muted hover:text-accent transition-colors">→ portus</a>
            </div>

            <div className="space-y-2.5">
              <a href="https://github.com/dinngo" target="_blank" rel="noopener noreferrer" className="block text-base text-muted hover:text-accent transition-colors">→ github</a>
            </div>

            <div className="space-y-2.5">
              <a href="/#about" className="block text-base text-muted hover:text-accent transition-colors">→ about</a>
              <a href="/#mission" className="block text-base text-muted hover:text-accent transition-colors">→ mission</a>
              <Link href="/careers" className="block text-base text-muted hover:text-accent transition-colors">→ careers</Link>
              <a href="mailto:support@dinngo.co" className="block text-base text-muted hover:text-accent transition-colors">→ contact</a>
            </div>
          </div>
        </div>

        <div className="mt-6 text-xs text-dim">
          &copy; {new Date().getFullYear()} Dinngo Labs. All rights reserved.{" "}
          <span className="cursor-blink" />
        </div>
      </div>
    </footer>
  );
}
