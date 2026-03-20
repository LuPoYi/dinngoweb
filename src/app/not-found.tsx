import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-foreground mb-4">404</h1>
        <p className="text-muted mb-8">This page doesn&apos;t exist.</p>
        <Link
          href="/"
          className="inline-flex items-center px-6 py-2.5 bg-accent text-white text-sm font-bold hover:bg-accent-dim transition-colors"
        >
          [ GO HOME ]
        </Link>
      </div>
    </div>
  );
}
