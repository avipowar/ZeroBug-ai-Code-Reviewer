import type { Metadata } from "next";

import { getServerSession } from "@/features/auth/actions";
import { FREE_MONTHLY_LIMIT } from "@/features/billing/server/usage";
import { LandingNavbar } from "@/features/landing/components/landing-navbar";
import { HeroSection } from "@/features/landing/components/hero-section";
import { PipelineSection } from "@/features/landing/components/pipeline-section";
import { FeaturesBento } from "@/features/landing/components/features-bento";
import { PricingSection } from "@/features/landing/components/pricing-section";
import { LandingFooter } from "@/features/landing/components/landing-footer";

export const metadata: Metadata = {
  title: "ZeroBugAIReviewer — Automated AI Pull Request Reviews",
  description:
    "Sync your GitHub codebase to Pinecone and get automated, context-aware AI pull request reviews.",
};

export default async function HomePage() {
  const session = await getServerSession();
  const isSignedIn = Boolean(session?.user);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050507] text-zinc-100 selection:bg-emerald-400/25 selection:text-emerald-200">
      {/* Background Architectural Grid + Top Aurora Glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_55%_at_50%_0%,#000_60%,transparent_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed top-[-140px] left-1/2 -z-10 h-[440px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-blue-500/20 blur-[130px]"
      />

      <LandingNavbar isSignedIn={isSignedIn} />
      <main>
        <HeroSection isSignedIn={isSignedIn} />
        <PipelineSection />
        <FeaturesBento />
        <PricingSection
          isSignedIn={isSignedIn}
          freeMonthlyLimit={FREE_MONTHLY_LIMIT}
        />
      </main>
      <LandingFooter isSignedIn={isSignedIn} />
    </div>
  );
}
