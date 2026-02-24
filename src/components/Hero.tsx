import Link from "next/link";

export default function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <pre className="text-accent glow text-[10px] md:text-xs leading-tight mb-10 overflow-x-auto">
{`
 ____  _                         _          _
|  _ \\(_)_ __  _ __   __ _  ___ | |    __ _| |__  ___
| | | | | '_ \\| '_ \\ / _\` |/ _ \\| |   / _\` | '_ \\/ __|
| |_| | | | | | | | | (_| | (_) | |__| (_| | |_) \\__ \\
|____/|_|_| |_|_| |_|\\__, |\\___/|_____\\__,_|_.__/|___/
                      |___/
`}
        </pre>

        <div className="text-muted text-xs mb-4">$ cat mission.txt</div>

        <div className="border border-border p-6 md:p-8 bg-card-bg">
          <p className="text-foreground leading-relaxed">
            &gt; Building the infrastructure layer for DeFi.
          </p>
          <p className="text-muted leading-relaxed mt-3">
            From composable strategies to intent-based execution, we ship
            products that power the next generation of decentralized finance.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href="/#products" className="inline-flex items-center px-5 py-2 bg-accent text-background text-xs font-bold hover:bg-accent-dim transition-colors">
            [ EXPLORE PRODUCTS ]
          </a>
          <Link href="/careers" className="inline-flex items-center px-5 py-2 border border-accent text-accent text-xs font-bold hover:bg-accent hover:text-background transition-all">
            [ WE&apos;RE HIRING ]
          </Link>
        </div>

        <div className="mt-16 text-xs">
          <div className="text-muted mb-3">$ dinngo --stats</div>
          <div className="border border-border bg-card-bg p-5">
            <pre className="text-foreground leading-loose">
{`┌─────────────────────────────────────────────────┐
│                                                 │
│  VOLUME_SETTLED ........... `}<span className="text-accent glow">$11,000,000,000+</span>{`  │
│  POSITIVE_SLIPPAGE ........... `}<span className="text-accent glow">$70,000,000+</span>{`  │
│  PROTOCOLS_INTEGRATED .................. `}<span className="text-accent glow">87+</span>{`  │
│  FOUNDED ................................ `}<span className="text-accent glow">2015</span>{` │
│                                                 │
└─────────────────────────────────────────────────┘`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
