export default function Mission() {
  return (
    <section id="mission" className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-muted text-sm mb-3">$ cat mission.md</div>

        <div className="border border-border bg-card-bg card p-6 md:p-8">
          <pre className="text-foreground whitespace-pre-wrap text-base leading-relaxed">
{`# What We Believe

DeFi has the potential to reshape global financial
infrastructure, but for most people, it's still too
complex and too hard to use. Dinngo Labs exists to solve
this.

We believe complex financial mechanisms should be
understandable and accessible. From Furucombo's
drag-and-drop interface, to Protocolink letting
developers integrate DeFi without writing smart
contracts, to Portus quietly finding the best trade
prices behind the scenes — we hide blockchain's
technical barriers behind the product, so users can
focus on what they actually want to do.`}
          </pre>

          <div className="mt-8 pt-6 border-t border-border">
            <div className="text-base text-muted mb-3">## What We&apos;re Building</div>
            <p className="text-base text-muted leading-relaxed">
              DeFi is moving from &ldquo;single protocols&rdquo; to
              &ldquo;intent-driven&rdquo; execution. Users simply express their
              trading intent, and Solvers handle the rest. Dinngo Labs sits at the
              heart of this transformation, exploring proprietary liquidity
              products, agent-native interfaces, and next-generation DeFi
              infrastructure.
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="text-base text-muted mb-3">## Beyond Solving</div>
            <p className="text-base text-muted leading-relaxed">
              We&apos;re not just a Solver company. We&apos;re moving from
              &ldquo;executing trades for other protocols&rdquo; to
              &ldquo;owning our own liquidity and trading
              infrastructure,&rdquo; building next-generation DeFi products
              that only a team with Solver capabilities could create.
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="text-base text-muted mb-3">## Engineering-Driven</div>
            <p className="text-base text-muted leading-relaxed">
              Every team member is expected to understand the full product
              picture, participate in strategy discussions, and stay sharp on
              market dynamics. We value open and transparent communication —
              good decisions come from thorough information sharing and candid
              dialogue.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
