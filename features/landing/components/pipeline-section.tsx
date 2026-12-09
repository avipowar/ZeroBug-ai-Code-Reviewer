import {
  BotIcon,
  DatabaseIcon,
  FolderGit2Icon,
  GitMergeIcon,
} from "lucide-react";

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Install GitHub App",
    desc: "Authorize with GitHub OAuth and grant access to selected public or private repositories.",
    tag: "OAuth + Installation ID",
    icon: FolderGit2Icon,
    glow: "group-hover:border-blue-400/40",
    iconColor: "text-blue-400",
  },
  {
    step: "02",
    title: "Sync Repo Vectors",
    desc: "Click Sync to chunk up to 200 code files into isolated Pinecone namespaces for codebase memory.",
    tag: "Pinecone RAG Index",
    icon: DatabaseIcon,
    glow: "group-hover:border-emerald-400/40",
    iconColor: "text-emerald-400",
  },
  {
    step: "03",
    title: "Trigger on PR Events",
    desc: "Opened, reopened, or synchronized PRs verify HMAC signatures and enqueue an Inngest worker.",
    tag: "github/pr.received",
    icon: GitMergeIcon,
    glow: "group-hover:border-blue-400/40",
    iconColor: "text-blue-400",
  },
  {
    step: "04",
    title: "Post AI Review",
    desc: "LLM evaluates unified diffs + repo context and posts structured Markdown feedback on GitHub.",
    tag: "Issues + Suggestions",
    icon: BotIcon,
    glow: "group-hover:border-emerald-400/40",
    iconColor: "text-emerald-400",
  },
];

export function PipelineSection() {
  return (
    <section
      id="pipeline"
      className="border-t border-white/[0.07] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
            How It Works
          </span>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Four automated steps from PR to review
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Built on event-driven webhooks, Pinecone vector retrieval, and
            fault-tolerant Inngest steps.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className={`group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0a0a0f] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#0e0e15] ${item.glow}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-zinc-500">
                      /{item.step}
                    </span>
                    <div className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                      <Icon className={`size-4 ${item.iconColor}`} />
                    </div>
                  </div>

                  <h3 className="mt-6 text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    {item.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
