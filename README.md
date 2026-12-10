# ZeroBug AI Code Reviewer

<p align="center">
  <img src="./public/93506170-1cba-4fd5-b466-a1348ad9bd3a.png" alt="ZeroBug AI Code Reviewer — Every Pull Request Reviewed with Full Codebase Context" width="100%" />
</p>

An AI-powered GitHub pull request reviewer that automatically analyzes code changes with full codebase context and posts actionable review comments on your PRs. Connect your GitHub App, and every opened, updated, or reopened pull request gets a structured markdown review — no manual sync required.

🔗 **Live App:** [zero-bug-ai-code-reviewer.vercel.app](https://zero-bug-ai-code-reviewer.vercel.app)

## Description

ZeroBug AI Code Reviewer is a full-stack SaaS application built with Next.js. It listens for GitHub pull request webhooks, fetches the PR diff, uses vector search to retrieve relevant code chunks, and generates a structured review with the Vercel AI SDK and OpenRouter. Reviews are posted back to GitHub automatically via the `zerobug-code-reviewer` bot.

Optionally, you can sync an entire repository into Pinecone for deeper cross-file context — helping the AI catch logic bugs, race conditions, and security flaws outside the immediate diff. PR reviews work out of the box without syncing; full-repo indexing enhances context for complex codebases.

The workspace dashboard lets you connect GitHub, browse repositories, track PR review history, monitor monthly usage, and manage Free or Pro subscriptions.

## Features

- **Automatic PR reviews** — Reviews run automatically on `opened`, `synchronize`, and `reopened` PR events via GitHub webhooks
- **AI-generated feedback** — Structured markdown reviews covering correctness, security, race conditions, performance, reliability, and maintainability
- **GitHub App integration** — Install the app on your GitHub account or organization to access repositories and post review comments
- **Vector-based context** — PR diffs and repository files are chunked and indexed in Pinecone so the model understands cross-file context
- **Optional full-repo sync** — Index a repository’s codebase into Pinecone for deeper architectural feedback
- **Workspace dashboard** — Overview metrics, connected repository list, pull request review history, and GitHub connection status
- **Review activity tracking** — Track recent reviews and statuses (`pending`, `processing`, `reviewed`, `rate-limited`)
- **Authentication** — Sign in with GitHub using Better Auth and custom session proxy routing
- **Subscription billing** — Free plan (limited monthly reviews, public repos) and Pro plan (unlimited reviews, private repos) via Razorpay webhooks
- **Background jobs** — Long-running repo sync and PR review workflows handled reliably with Inngest
- **Dark mode** — Theme support across the landing page and dashboard UI

## Tech Stack & Tools

### Frontend

| Tool                                                      | Purpose                                     |
| --------------------------------------------------------- | ------------------------------------------- |
| [Next.js 16](https://nextjs.org/)                         | React framework (App Router)                |
| [React 19](https://react.dev/)                            | UI library                                  |
| [TypeScript](https://www.typescriptlang.org/)             | Type-safe JavaScript                        |
| [Tailwind CSS 4](https://tailwindcss.com/)                | Utility-first styling                       |
| [shadcn/ui](https://ui.shadcn.com/)                       | Accessible UI components                    |
| [TanStack Query](https://tanstack.com/query)              | Server state, caching, and mutations        |
| [Lucide React](https://lucide.dev/)                       | Icons                                       |
| [Streamdown](https://github.com/vercel/streamdown)        | Streaming markdown rendering for AI reviews |
| [Recharts](https://recharts.org/)                         | Dashboard analytics charts                  |
| [next-themes](https://github.com/pacocoursey/next-themes) | Dark / light mode support                   |

### Backend & Data

| Tool                                        | Purpose                                         |
| ------------------------------------------- | ----------------------------------------------- |
| [PostgreSQL](https://www.postgresql.org/)   | Primary relational database                     |
| [Prisma 7](https://www.prisma.io/)          | ORM and schema migrations                       |
| [Better Auth](https://www.better-auth.com/) | GitHub OAuth and session management             |
| [Inngest](https://www.inngest.com/)         | Durable background jobs (PR reviews, repo sync) |

### AI & Search

| Tool                                    | Purpose                                      |
| --------------------------------------- | -------------------------------------------- |
| [Vercel AI SDK](https://sdk.vercel.ai/) | LLM integration (`generateText`)             |
| [OpenRouter](https://openrouter.ai/)    | Multi-model AI provider gateway              |
| [Pinecone](https://www.pinecone.io/)    | Vector database for codebase chunk retrieval |

### GitHub & Payments

| Tool                                                     | Purpose                                            |
| -------------------------------------------------------- | -------------------------------------------------- |
| [Octokit](https://github.com/octokit/octokit.js)         | GitHub App API (PR files, repo contents, comments) |
| [GitHub App + Webhooks](https://docs.github.com/en/apps) | PR events and repository access                    |
| [Razorpay](https://razorpay.com/)                        | Subscriptions and billing webhooks                 |

### Dev Tools

| Tool                                                   | Purpose                         |
| ------------------------------------------------------ | ------------------------------- |
| [ESLint](https://eslint.org/)                          | Code linting                    |
| [Inngest CLI](https://www.inngest.com/docs/dev-server) | Local background job dev server |

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database
- GitHub OAuth App + GitHub App
- Pinecone index (integrated embeddings: `llama-text-embed-v2`, field map `text=chunk_text`)
- OpenRouter API key
- Razorpay account (for subscriptions)

### Environment

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

### Install & run

```bash
npm install
npx prisma migrate dev
npm run dev
```

For background jobs locally, run the Inngest dev server in a separate terminal:

```bash
npx inngest-cli@latest dev
```

Set `INNGEST_DEV=1` in your `.env` when using the local Inngest dev server.

Open [http://localhost:3000](http://localhost:3000), sign in with GitHub, connect the GitHub App, and open a pull request on a connected repository to trigger your first AI review.

app/ # Next.js App Router pages and API endpoints
features/
auth/ # GitHub OAuth sign-in, session helpers, auth proxy
billing/ # Razorpay subscriptions, checkout, and usage limits
dashboard/ # Dashboard shell and sidebar navigation
github/ # GitHub App helpers, webhooks, and installations
landing/ # Landing page sections and interactive previews
overview/ # Dashboard overview metrics and recent activity
pull-requests/ # PR list and AI review display
repo-sync/ # Optional full-repo Pinecone indexing
reviews/ # PR review pipeline (Inngest + OpenRouter AI)
components/ # Shared UI components
lib/ # Auth config, Prisma DB client, Pinecone vector helpers
prisma/ # Database schema and migrations
