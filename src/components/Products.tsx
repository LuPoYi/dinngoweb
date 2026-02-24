const products = [
  {
    id: "portus",
    name: "PORTUS",
    tagline: "The leading intent solver for DeFi.",
    description:
      "When traders swap on CoW Swap or Uniswap, Portus competes to win their orders — solving CoW Protocol batch auctions and filling UniswapX intents to deliver optimal execution. We route across 87+ protocols to find the best price, returning $70M+ in positive slippage to traders over the past two years.",
    stats: [
      { key: "volume_settled", val: "$11B+" },
      { key: "positive_slippage", val: "$70M+" },
      { key: "trades_executed", val: "2.8M+" },
    ],
    badges: ["cowswap", "uniswap"],
    links: [
      { label: "portus.xyz", href: "https://www.portus.xyz" },
      { label: "dashboard", href: "https://www.portus.xyz" },
    ],
  },
  {
    id: "furucombo",
    name: "FURUCOMBO",
    tagline: "Compose DeFi strategies visually.",
    description:
      "Drag-and-drop multi-protocol transactions into a single execution. Manage lending positions, swap across DEXes, and automate complex DeFi workflows — no code required.",
    stats: [
      { key: "protocols", val: "80+" },
      { key: "chains", val: "10+" },
    ],
    badges: ["aave", "compound", "morpho", "uniswap"],
    links: [
      { label: "furucombo.app", href: "https://furucombo.app" },
      { label: "docs", href: "https://docs.furucombo.app" },
    ],
  },
  {
    id: "protocolink",
    name: "PROTOCOLINK",
    tagline: "The composability engine behind our products.",
    description:
      "A developer SDK for building multi-protocol DeFi transactions. TypeScript and Go SDKs with Permit2 integration and 87+ protocol integrations across 10+ chains.",
    stats: [
      { key: "integrations", val: "87+" },
      { key: "chains", val: "10+" },
    ],
    badges: ["typescript", "go", "open-source"],
    links: [
      { label: "docs", href: "https://docs.protocolink.com" },
      { label: "github", href: "https://github.com/dinngo" },
    ],
  },
  {
    id: "dinngo-exchange",
    name: "DINNGO_EXCHANGE",
    tagline: "Where it all started.",
    description:
      "In 2019, we built the first decentralized exchange registered as an MSB with FinCEN — pioneering regulatory-compliant DEX trading.",
    stats: [],
    badges: ["fincen-msb", "2019"],
    links: [],
    legacy: true,
  },
];

export default function Products() {
  return (
    <section id="products" className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-muted text-sm mb-3">$ ls ./products/</div>

        <div className="space-y-6">
          {products.map((product) => (
            <div
              key={product.id}
              className={`border bg-card-bg card p-6 md:p-8 transition-colors ${
                product.legacy ? "border-dim" : "border-border hover:border-accent/40"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className={`text-lg font-bold ${product.legacy ? "text-muted" : "text-accent glow"}`}>
                    ./{product.id}/
                  </h3>
                  <p className="text-foreground mt-1 text-base">{product.tagline}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.badges.map((badge) => (
                    <span key={badge} className="text-xs text-muted">[{badge}]</span>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-muted text-base leading-relaxed">{product.description}</p>

              {product.stats.length > 0 && (
                <div className="mt-5 font-mono text-base space-y-1">
                  {product.stats.map((stat) => (
                    <div key={stat.key}>
                      <span className="text-muted">{stat.key}:</span>{" "}
                      <span className="text-accent">{stat.val}</span>
                    </div>
                  ))}
                </div>
              )}

              {product.links.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-4">
                  {product.links.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-base text-accent hover:underline">
                      → {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
