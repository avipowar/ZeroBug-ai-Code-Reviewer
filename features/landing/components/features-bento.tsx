import { CpuIcon, LayersIcon, LockIcon, ShieldAlertIcon } from "lucide-react";

const SUPPORTED_TECH = [
  "TypeScript",
  "Next.js",
  "Python",
  "Go",
  "Rust",
  "Java",
  "Prisma",
  "SQL",
];

export function FeaturesBento() {
  return (
    <section
      id="features"
      className="border-t border-white/[0.07] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
            Capabilities
          </span>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built like an internal staff engineer
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-gradient-to-br from-emerald-500/[0.07] via-[#0a0a0f] to-[#0a0a0f] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] md:col-span-7">
            <div>
              <div className="inline-flex size-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15">
                <LayersIcon className="size-5 text-emerald-400" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">
                Dual-Namespace Pinecone RAG Memory
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                PR diffs are embedded into isolated per-PR namespaces while
                simultaneously querying your synced repository codebase—so the
                reviewer understands your Prisma models, helpers, and types
                before suggesting changes.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {SUPPORTED_TECH.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0a0a0f] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] md:col-span-5">
            <div>
              <div className="inline-flex size-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15">
                <ShieldAlertIcon className="size-5 text-blue-400" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">
                6-Point Engineering Audit
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                Scans every diff for Correctness, Security vulnerabilities, N+1
                Performance bottlenecks, Reliability edge cases, Readability,
                and Maintainability.
              </p>
            </div>
            <div className="mt-6 rounded-xl border border-white/[0.06] bg-black/40 p-3 font-mono text-xs text-emerald-300">
              Zero noise: stays concise when your PR is already clean.
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0f] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] md:col-span-5">
            <div className="inline-flex size-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15">
              <LockIcon className="size-5 text-emerald-400" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-white">
              HMAC-Verified &amp; Tenant Isolated
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Every incoming GitHub webhook verifies{" "}
              <code className="text-zinc-200">x-hub-signature-256</code> and
              scopes database and Pinecone queries strictly to your installation
              ID.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0f] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] md:col-span-7">
            <div className="inline-flex size-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15">
              <CpuIcon className="size-5 text-blue-400" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-white">
              Fault-Tolerant Inngest Step Execution
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Diff chunking, vector indexing, context retrieval, and Markdown
              comment posting execute as durable Inngest steps—so large pull
              requests never time out webhooks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
