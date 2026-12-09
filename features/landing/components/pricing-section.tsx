import Link from "next/link";
import { ArrowUpRightIcon, CheckIcon, ZapIcon } from "lucide-react";

type PricingSectionProps = {
  isSignedIn: boolean;
  freeMonthlyLimit: number;
};

export function PricingSection({
  isSignedIn,
  freeMonthlyLimit,
}: PricingSectionProps) {
  const primaryHref = isSignedIn ? "/dashboard" : "/sign-in";

  return (
    <section
      id="pricing"
      className="border-t border-white/[0.07] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Pricing
          </span>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Start free, go unlimited anytime
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Get {freeMonthlyLimit} automated PR reviews every month for free, or
            unlock unlimited reviews with Pro.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {/* Free Tier */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0a0a0f] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Free</h3>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 text-xs text-zinc-400">
                  Forever Free
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">
                For solo developers testing AI reviews on personal repos
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold text-white">₹0</span>
                <span className="text-sm text-zinc-500">/ month</span>
              </div>

              <ul className="mt-8 space-y-3.5 text-sm text-zinc-300">
                <li className="flex items-center gap-3">
                  <CheckIcon className="size-4 text-zinc-400" />
                  <span>
                    <strong className="text-white">
                      {freeMonthlyLimit} AI PR reviews
                    </strong>{" "}
                    per month
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon className="size-4 text-zinc-400" />
                  <span>Public &amp; private GitHub repositories</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon className="size-4 text-zinc-400" />
                  <span>Pinecone codebase sync &amp; RAG context</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon className="size-4 text-zinc-400" />
                  <span>GitHub PR comments &amp; review history</span>
                </li>
              </ul>
            </div>

            <Link
              href={primaryHref}
              className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.09]"
            >
              {isSignedIn ? "Open Dashboard" : "Get Started Free"}
            </Link>
          </div>

          {/* Pro Tier */}
          <div className="relative flex flex-col justify-between rounded-2xl border border-emerald-400/40 bg-gradient-to-b from-emerald-500/[0.1] via-[#0a0a0f] to-[#0a0a0f] p-8 shadow-[0_0_60px_-15px_rgba(16,185,129,0.3),inset_0_1px_0_rgba(110,231,183,0.25)]">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-emerald-300">Pro</h3>
                <span className="rounded-full bg-emerald-400 px-3 py-0.5 text-xs font-bold text-zinc-950">
                  Unlimited
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">
                For active builders and teams shipping pull requests daily
              </p>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-white">
                  Unlimited
                </span>
                <span className="text-sm text-zinc-400">reviews / month</span>
              </div>

              <ul className="mt-8 space-y-3.5 text-sm text-zinc-200">
                <li className="flex items-center gap-3">
                  <CheckIcon className="size-4 text-emerald-400" />
                  <span>
                    <strong className="text-white">Unlimited</strong> AI pull
                    request reviews
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon className="size-4 text-emerald-400" />
                  <span>Full-repository Pinecone RAG indexing</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon className="size-4 text-emerald-400" />
                  <span>Unlimited public &amp; private repositories</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon className="size-4 text-emerald-400" />
                  <span>Instant Razorpay checkout &amp; cancel anytime</span>
                </li>
              </ul>
            </div>

            <Link
              href={isSignedIn ? "/dashboard/settings" : "/sign-in"}
              className="group mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 px-6 text-sm font-bold text-zinc-950 shadow-[0_0_30px_-5px_rgba(16,185,129,0.6)] transition hover:brightness-110 active:scale-[0.98]"
            >
              <ZapIcon className="size-4" />
              <span>{isSignedIn ? "Upgrade to Pro" : "Start with Pro"}</span>
              <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
