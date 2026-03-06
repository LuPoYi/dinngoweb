export default function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-muted text-sm mb-3">$ cat about.md</div>

        <div className="border border-border bg-card-bg card p-6 md:p-8">
          <pre className="text-foreground whitespace-pre-wrap text-base leading-relaxed">
{`# About Dinngo Labs

Dinngo Labs' story began with a simple question: why
can't exchanging assets between two people be
faster and more intuitive?

Founder Hsuan-Ting Chu entered the internet industry
in 2014, building a social payment app in San
Francisco. After expanding to the US in 2015, the
team began thinking about a more fundamental problem
— how to make asset exchange faster and more
efficient.

In 2017, Dinngo Labs brought blockchain into its products,
building a hybrid DEX and obtaining a FinCEN MSB
license — the world's first DEX to hold one.

In 2020, we launched Furucombo, pioneering the "DeFi
Lego" concept. By 2021, annual transaction volume
exceeded NT$120 billion. Then we went deeper —
building Protocolink developer SDK and Portus trade
solver, evolving from frontend products to the
foundational layer of DeFi infrastructure.

> Every transformation revolves around one belief:
> better technology makes financial services simpler.`}
          </pre>

          <div className="mt-8 pt-6 border-t border-border">
            <div className="text-base text-muted mb-3">## Team</div>
            <div className="text-base">
              <span className="text-foreground">Engineering-led team</span>
            </div>
            <p className="text-base text-muted mt-2 leading-relaxed">
              Technical depth spanning smart contract development,
              MEV research, on-chain trade routing, and intent-based
              architecture design.
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="text-base text-muted mb-3">## Location</div>
            <div className="text-base">
              <span className="text-foreground">Taipei, Taiwan</span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="text-base text-muted mb-3">## Open Source</div>
            <p className="text-base text-muted">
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
