import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers — Dinngo Labs",
  description:
    "Join Dinngo Labs and build the future of DeFi infrastructure. Open positions across engineering and research.",
};

const values = [
  { key: "engineering_driven", description: "We're an engineering-led team. Everyone is expected to understand the full product picture, participate in strategy discussions, and stay sharp on market dynamics." },
  { key: "open_transparent", description: "We value open and transparent communication. Good decisions come from thorough information sharing and candid dialogue." },
  { key: "deep_ownership", description: "Every team member is more than just an executor. You own your domain end to end, from architecture to deployment." },
  { key: "defi_native", description: "We use what we build. Deep technical expertise in smart contracts, MEV research, and intent-based systems." },
];

const openings = [
  { title: "Senior Solidity Engineer", team: "portus", location: "taipei/remote", type: "full-time", status: "OPEN" },
  { title: "Backend Engineer (Go)", team: "portus", location: "taipei/remote", type: "full-time", status: "OPEN" },
  { title: "Senior Frontend Engineer", team: "furucombo", location: "taipei/remote", type: "full-time", status: "OPEN" },
  { title: "DeFi Research Analyst", team: "dinngo", location: "taipei/remote", type: "full-time", status: "OPEN" },
];

export default function CareersPage() {
  return (
    <div className="pt-20 pb-16 md:pt-28 md:pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <pre className="text-accent glow font-bold text-xs md:text-sm leading-tight mb-8 overflow-x-auto">
{`
   ___
  / __|__ _ _ _ ___ ___ _ _ ___
 | (__/ _\` | '_/ -_) -_) '_(_-<
  \\___\\__,_|_| \\___\\___|_| /__/
`}
        </pre>

        <div className="text-muted text-sm mb-3">$ cat careers.txt</div>

        <div className="border border-border bg-card-bg card p-6 md:p-8 mb-12">
          <p className="text-foreground text-lg leading-relaxed">&gt; Build the future of DeFi with us.</p>
          <p className="text-muted leading-relaxed mt-3 text-base">
            We&apos;re an engineering-driven team building DeFi
            infrastructure from Taipei. Our technical depth spans smart
            contract development, MEV research, on-chain trade routing,
            and intent-based architecture design.
          </p>
        </div>

        <div className="text-muted text-sm mb-3">$ dinngo --values</div>

        <div className="border border-border bg-card-bg card p-6 md:p-8 mb-12">
          <div className="text-base text-muted mb-4"># core values (readonly)</div>
          <div className="space-y-4">
            {values.map((value) => (
              <div key={value.key} className="flex gap-3">
                <span className="text-accent shrink-0">→</span>
                <div>
                  <span className="text-accent font-bold text-base">{value.key}</span>
                  <p className="text-muted text-base mt-0.5">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-muted text-sm mb-3">$ dinngo --perks</div>

        <div className="border border-accent/30 bg-card-bg card p-6 md:p-8 mb-12">
          <pre className="text-base leading-loose">
{`PERK                VALUE
────                ─────
`}<span className="text-accent">remote_friendly</span>{`     work from anywhere
`}<span className="text-accent">token_comp</span>{`          aligned incentives
`}<span className="text-accent">conferences</span>{`         ETH events worldwide
`}<span className="text-accent">open_source</span>{`         your work ships publicly`}
          </pre>
        </div>

        <div className="text-muted text-sm mb-3">$ dinngo jobs --list --status=open</div>

        <div className="border border-border bg-card-bg card overflow-hidden mb-8">
          <div className="px-6 py-3 border-b border-border bg-surface text-xs text-muted">
            <div className="hidden md:grid grid-cols-[1fr_120px_140px_80px] gap-4">
              <span>ROLE</span>
              <span>TEAM</span>
              <span>LOCATION</span>
              <span>STATUS</span>
            </div>
            <div className="md:hidden">OPEN POSITIONS</div>
          </div>

          {openings.map((job) => (
            <a
              key={job.title}
              href="https://portusxyz.notion.site/Portus-is-hiring-1b5b01de1bc4802b9737c411056e77e7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Apply for ${job.title} — ${job.team}`}
              className="block px-6 py-4 border-b border-border last:border-b-0 hover:bg-accent/5 transition-colors group"
            >
              <div className="hidden md:grid grid-cols-[1fr_120px_140px_80px] gap-4 text-base">
                <span className="text-foreground group-hover:text-accent transition-colors font-bold truncate">{job.title}</span>
                <span className="text-muted truncate">{job.team}</span>
                <span className="text-muted truncate">{job.location}</span>
                <span className="text-accent font-bold">[{job.status}]</span>
              </div>
              <div className="md:hidden text-base">
                <div className="text-foreground group-hover:text-accent transition-colors font-bold">{job.title}</div>
                <div className="text-muted mt-1">{job.team} · {job.location} <span className="text-accent ml-2">[{job.status}]</span></div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-base text-muted">
          <span className="text-dim">#</span> Don&apos;t see a match? Email{" "}
          <a href="mailto:support@dinngo.co" className="text-accent hover:underline">support@dinngo.co</a>
        </div>

        <div className="mt-8">
          <Link href="/" className="text-base text-muted hover:text-accent transition-colors">$ cd ..</Link>
        </div>
      </div>
    </div>
  );
}
