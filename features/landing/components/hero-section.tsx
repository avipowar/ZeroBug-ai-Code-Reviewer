import {
  ArrowUpRightIcon,
  BotIcon,
  DatabaseIcon,
  FileCode2Icon,
  GitBranchIcon,
  GitPullRequestIcon,
  RefreshCwIcon,
  TerminalIcon,
} from "lucide-react";

import {
  GitHubMark,
  PrimaryCtaButton,
  SecondaryCtaButton,
} from "./cta-buttons";

type HeroSectionProps = {
  isSignedIn: boolean;
};

export function HeroSection({ isSignedIn }: HeroSectionProps) {
  const primaryHref = isSignedIn ? "/dashboard" : "/sign-in";

  return (
    <section className="pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <a
            href="#pipeline"
            className="group mb-8 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] py-1 pr-3.5 pl-2 text-xs font-medium text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition hover:border-emerald-400/50 hover:bg-emerald-500/[0.12]"
          >
            <span className="rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-950">
              RAG v2
            </span>
            <span>Full-Repo Pinecone Indexing + Automated PR Reviews</span>
            <ArrowUpRightIcon className="size-3.5 text-emerald-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[64px] lg:leading-[1.06]">
            Every pull request reviewed with{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-blue-400 bg-clip-text text-transparent">
              full codebase context
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Install the GitHub App, sync your repository vectors into Pinecone,
            and let ZeroBugAIReviewer catch logic bugs, race conditions, and
            security flaws before you merge.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <PrimaryCtaButton href={primaryHref}>
              <GitHubMark className="size-4 text-emerald-400" />
              <span>
                {isSignedIn
                  ? "Open Workspace Dashboard"
                  : "Continue with GitHub"}
              </span>
              <ArrowUpRightIcon className="size-4 text-emerald-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </PrimaryCtaButton>

            <SecondaryCtaButton href="#pipeline">
              <TerminalIcon className="size-4 text-zinc-400 transition-colors group-hover:text-emerald-400" />
              <span>See How It Works</span>
            </SecondaryCtaButton>
          </div>
        </div>

        {/* 3-Pane Developer Workbench Preview */}
        <div id="workbench" className="mx-auto mt-16 max-w-5xl">
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-[1px] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95),0_0_60px_-20px_rgba(16,185,129,0.2)]">
            <div className="overflow-hidden rounded-2xl bg-[#09090d]">
              {/* Top Chrome Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0d0d12] px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-red-500/70" />
                    <span className="size-2.5 rounded-full bg-amber-500/70" />
                    <span className="size-2.5 rounded-full bg-emerald-500/70" />
                  </div>
                  <span className="h-4 w-px bg-white/10" />
                  <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
                    <GitPullRequestIcon className="size-3.5 text-emerald-400" />
                    <span>avipowar/zerobug-code-reviewer</span>
                    <span className="rounded bg-white/5 px-1.5 py-0.5 text-zinc-400">
                      PR #18
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-blue-300">
                    <DatabaseIcon className="size-3" />
                    Pinecone: 142 chunks synced
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Reviewed
                  </span>
                </div>
              </div>

              {/* Workbench Body */}
              <div className="grid lg:grid-cols-12">
                {/* Left Code Diff Pane */}
                <div className="border-b border-white/[0.07] p-5 font-mono text-xs lg:col-span-6 lg:border-r lg:border-b-0">
                  <div className="mb-3 flex items-center justify-between text-[11px] text-zinc-500">
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <FileCode2Icon className="size-3.5 text-blue-400" />
                      features/github/server/webhook-handler.ts
                    </span>
                    <span className="text-emerald-400">+14 -3</span>
                  </div>

                  <div className="space-y-1.5 rounded-xl border border-white/[0.06] bg-[#060609] p-3.5 leading-relaxed">
                    <div className="text-zinc-500">
                      @@ -42,7 +42,14 @@ export async function handleWebhook()
                    </div>
                    <div className="text-zinc-400">
                      {" "}
                      const payload = await request.text();
                    </div>
                    <div className="rounded bg-red-500/10 px-2 py-0.5 text-red-300">
                      - const event = JSON.parse(payload);
                    </div>
                    <div className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                      + const isValid = await isSignatureValid(payload, sig);
                    </div>
                    <div className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                      + if (!isValid) return Response.json(&#123; error:
                      &quot;401&quot; &#125;);
                    </div>
                    <div className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                      + await inngest.send(&#123; name:
                      &quot;github/pr.received&quot; &#125;);
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-[11px]">
                    <span className="flex items-center gap-2 text-zinc-400">
                      <GitBranchIcon className="size-3.5 text-emerald-400" />
                      Base branch: <strong className="text-white">main</strong>
                    </span>
                    <span className="flex items-center gap-1 text-emerald-400">
                      <RefreshCwIcon className="size-3" />
                      Context matched
                    </span>
                  </div>
                </div>

                {/* Right AI Bot Review Pane */}
                <div className="p-5 lg:col-span-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-8 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15">
                        <BotIcon className="size-4 text-emerald-400" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white">
                            ZeroBugAIReviewer
                          </span>
                          <span className="rounded bg-emerald-500/15 px-1.5 py-0.2 font-mono text-[10px] font-semibold text-emerald-300">
                            AI BOT
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-500">
                          Posted automatically on GitHub PR #18
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3 text-xs leading-relaxed">
                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3.5">
                      <p className="font-semibold text-emerald-400">
                        ✅ What looks good
                      </p>
                      <p className="mt-1 text-zinc-300">
                        HMAC signature is verified against the raw{" "}
                        <code className="rounded bg-black/50 px-1 py-0.5 text-emerald-300">
                          request.text()
                        </code>{" "}
                        body before parsing JSON, preventing payload spoofing.
                      </p>
                    </div>

                    <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-3.5">
                      <p className="font-semibold text-amber-400">
                        ⚠️ Suggestion
                      </p>
                      <p className="mt-1 text-zinc-300">
                        Filter{" "}
                        <code className="rounded bg-black/50 px-1 py-0.5 text-amber-200">
                          REVIEWABLE_ACTIONS
                        </code>{" "}
                        before calling{" "}
                        <code className="rounded bg-black/50 px-1 py-0.5 text-amber-200">
                          savePullRequest()
                        </code>{" "}
                        to avoid unnecessary Prisma upserts on closed PRs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
