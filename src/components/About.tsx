export default function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-muted text-sm mb-3">$ cat about.md</div>

        <div className="border border-border bg-card-bg card p-6 md:p-8">
          <pre className="text-foreground whitespace-pre-wrap text-base leading-relaxed">
{`# About Dinngo Labs

Founded in 2015, Dinngo Labs is a product studio
building DeFi infrastructure from Taipei and
San Francisco.

We've evolved from a mobile payment startup to a
regulated DEX, to the team behind Furucombo — one
of DeFi's most recognized composability tools — and
now Portus, a leading intent solver processing
billions in trade volume.

> Our mission: make DeFi accessible, secure, and
> efficient for everyone — whether you're a
> first-time user or a protocol developer.`}
          </pre>

          <div className="mt-8 pt-6 border-t border-border">
            <div className="text-sm text-muted mb-3">## Backed by</div>
            <div className="flex flex-wrap gap-2">
              {["Binance X", "Multicoin Capital", "1kx", "Defiance Capital", "SevenX Ventures"].map((name) => (
                <span key={name} className="text-sm text-accent font-bold">[{name}]</span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="text-sm text-muted mb-3">## Locations</div>
            <div className="text-sm">
              <span className="text-foreground">Taipei, Taiwan</span>
              <span className="text-muted"> | </span>
              <span className="text-foreground">San Francisco, CA</span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="text-sm text-muted mb-3">## Open Source</div>
            <p className="text-sm text-muted">
              We build in the open. View our repos at{" "}
              <a href="https://github.com/dinngo" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                github.com/dinngo
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
