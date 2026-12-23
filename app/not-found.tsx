import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[65vh] flex items-center justify-center px-5 sm:px-8 py-24">
      <div className="max-w-md w-full text-center space-y-5">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
          404 · Not Found
        </p>
        <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--fg)]">
          Page not found
        </h1>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--fg)] text-[var(--bg)] text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

