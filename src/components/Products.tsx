const products = [
  {
    id: "portus",
    name: "PORTUS",
    tagline: "Intent-based trade solver.",
    description:
      "Active on major intent protocols like CoW Protocol and UniswapX, Portus finds the optimal execution path and price for users on-chain. Processing over $11 billion in annual trade volume, serving users from 30+ countries with Europe and the US as primary markets. Continuously optimizing algorithms and liquidity integration to deliver better trading outcomes.",
    stats: [
      { key: "annual_volume", val: "$11B+" },
      { key: "positive_slippage", val: "$70M+" },
      { key: "countries", val: "30+" },
    ],
    badges: ["cow-protocol", "uniswapx"],
    links: [
      { label: "portus.xyz", href: "https://www.portus.xyz" },
    ],
  },
  {
    id: "furucombo",
    name: "FURUCOMBO",
    tagline: "DeFi aggregation platform.",
    description:
      "A drag-and-drop DeFi aggregation platform that lets users combine multiple protocol operations into a single transaction — no code required. Cross-protocol asset transfers, flash loan arbitrage, or multi-step DeFi strategies, all through visual composition. Pioneered the \"DeFi Lego\" concept, with annual transaction volume exceeding NT$120 billion by 2021.",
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
    tagline: "DeFi developer SDK & API.",
    description:
      "Developer-facing infrastructure offering highly composable APIs and SDKs. Integrate multiple DeFi protocol functionalities without writing smart contracts. From lending position management (Lending Kit) and multi-step transaction bundling (Zaps) to automation and flash loan bots. Supports Ethereum, Arbitrum, Base, Polygon, Optimism and more.",
    stats: [
      { key: "integrations", val: "87+" },
      { key: "chains", val: "10+" },
    ],
    badges: ["typescript", "go", "open-source"],
    links: [
      { label: "protocolink.com", href: "https://protocolink.com" },
      { label: "docs", href: "https://docs.protocolink.com" },
      { label: "github", href: "https://github.com/dinngo" },
    ],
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
              className="border bg-card-bg card p-6 md:p-8 transition-colors border-border hover:border-accent/40"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-accent glow">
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
