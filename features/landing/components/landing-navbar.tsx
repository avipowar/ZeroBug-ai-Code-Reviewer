import Link from "next/link";
import { ChevronRightIcon, SparklesIcon } from "lucide-react";

type LandingNavbarProps = {
  isSignedIn: boolean;
};

export function LandingNavbar({ isSignedIn }: LandingNavbarProps) {
  const primaryHref = isSignedIn ? "/dashboard" : "/sign-in";

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border border-white/10 bg-[#0a0a0e]/75 px-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-xl sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <SparklesIcon className="size-4 text-emerald-400" />
          </div>
          <span className="text-sm font-bold tracking-tight text-white sm:text-base">
            ZeroBug<span className="text-emerald-400">AIReviewer</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-xs font-medium text-zinc-400 md:flex">
          <a href="#workbench" className="transition hover:text-white">
            Live Preview
          </a>
          <a href="#pipeline" className="transition hover:text-white">
            How It Works
          </a>
          <a href="#features" className="transition hover:text-white">
            Features
          </a>
          <a href="#pricing" className="transition hover:text-white">
            Pricing
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {!isSignedIn && (
            <Link
              href="/sign-in"
              className="hidden rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:text-white sm:inline-flex"
            >
              Sign in
            </Link>
          )}
          <Link
            href={primaryHref}
            className="group inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-zinc-950 shadow-[0_0_20px_rgba(255,255,255,0.2)] transition hover:bg-emerald-300"
          >
            <span>{isSignedIn ? "Dashboard" : "Get Started"}</span>
            <ChevronRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
