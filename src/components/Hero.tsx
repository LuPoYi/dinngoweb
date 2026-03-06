import Link from "next/link";

export default function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <pre className="text-accent glow font-bold text-xs md:text-sm leading-tight mb-10 overflow-x-auto">
{`
 ____  _                           _          _
|  _ \\(_)_ __  _ __   __ _  ___   | |    __ _| |__  ___
| | | | | '_ \\| '_ \\ / _\` |/ _ \\  | |   / _\` | '_ \\/ __|
| |_| | | | | | | | | (_| | (_) | | |__| (_| | |_) \\__ \\
|____/|_|_| |_|_| |_|\\__, |\\___/  |_____\\__,_|_.__/|___/
                      |___/
`}
        </pre>

        <div className="text-muted text-sm mb-4">$ cat mission.txt</div>

        <div className="border border-border p-6 md:p-8 bg-card-bg card">
          <p className="text-foreground text-lg leading-relaxed">
            &gt; Rebuilding finance with better infrastructure.
          </p>
          <p className="text-muted leading-relaxed mt-3 text-base">
            From mobile payments to blockchain exchanges, from DeFi
            aggregation to intent solving — every transformation at Dinngo Labs
            revolves around one belief: better technology makes financial
            services simpler.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href="/#products" className="inline-flex items-center px-6 py-2.5 bg-accent text-white text-sm font-bold hover:bg-accent-dim transition-colors">
            [ EXPLORE PRODUCTS ]
          </a>
          <Link href="/careers" className="inline-flex items-center px-6 py-2.5 border border-accent text-accent text-sm font-bold hover:bg-accent hover:text-white transition-all">
            [ WE&apos;RE HIRING ]
          </Link>
        </div>

        <div className="mt-16">
          <div className="text-muted text-sm mb-3">$ dinngo --stats</div>
          <div className="border border-border bg-card-bg card overflow-hidden">
            <div className="px-6 py-4 border-b border-border text-xs text-dim">SYSTEM STATUS</div>
            <div className="px-6 py-5 space-y-3 font-mono text-base">
              <div className="flex justify-between"><span className="text-muted">ANNUAL_VOLUME</span><span className="text-accent glow font-bold">$11,000,000,000+</span></div>
              <div className="flex justify-between"><span className="text-muted">POSITIVE_SLIPPAGE</span><span className="text-accent glow font-bold">$70,000,000+</span></div>
              <div className="flex justify-between"><span className="text-muted">COUNTRIES_SERVED</span><span className="text-accent glow font-bold">30+</span></div>
              <div className="flex justify-between"><span className="text-muted">SINCE</span><span className="text-accent glow font-bold">2014</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
