import Link from "next/link";
import { SparklesIcon } from "lucide-react";

type LandingFooterProps = {
  isSignedIn: boolean;
};

export function LandingFooter({ isSignedIn }: LandingFooterProps) {
  const primaryHref = isSignedIn ? "/dashboard" : "/sign-in";

  return (
    <footer className="border-t border-white/[0.07] bg-[#040406] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2">
          <SparklesIcon className="size-3.5 text-emerald-400" />
          <span>
            © {new Date().getFullYear()} ZeroBugAIReviewer. Built for cleaner
            codebases.
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#workbench" className="transition hover:text-zinc-300">
            Preview
          </a>
          <a href="#pipeline" className="transition hover:text-zinc-300">
            How It Works
          </a>
          <a href="#pricing" className="transition hover:text-zinc-300">
            Pricing
          </a>
          <Link href={primaryHref} className="transition hover:text-zinc-300">
            {isSignedIn ? "Dashboard" : "Sign In"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
