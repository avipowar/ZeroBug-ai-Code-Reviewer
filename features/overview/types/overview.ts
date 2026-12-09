/**
 * Defines the data types for the Dashboard Overview page.
 *
 * OverviewData is prepared on the server and passed
 * to OverviewContent as props.
 */

import type {
  GithubInstallationStatus,
  SubscriptionPlan,
} from "@/features/dashboard/lib/types";

/**
 * Defines repository counts for the Overview stat card.
 * hasMorePages indicates whether more repositories are available.
 */

export type OverviewRepoSummary = {
  totalCount: number;
  publicCount: number;
  privateCount: number;
  hasMorePages: boolean;
};

/** Simplified review outcome labels for the activity feed. */
export type OverviewActivityStatus =
  | "approved"
  | "changes_requested"
  | "rate_limited";

/** One row in the "Recent activity" list on the Overview page. */
export type OverviewActivityItem = {
  id: string;
  repoFullName: string;
  prNumber: string;
  status: OverviewActivityStatus;
  reviewedAt: string;
};

/**
 * Everything the Overview page needs in a single object.
 * `repos` is null when the GitHub App is not connected yet.
 */

export type OverviewData = {
  installation: GithubInstallationStatus;
  repos: OverviewRepoSummary | null;
  reviewsUsed: number;
  reviewsLimit: number | null;
  plan: SubscriptionPlan;
  recentActivity: OverviewActivityItem[];
};
