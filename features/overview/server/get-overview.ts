/**
 * Gets all the data needed for the dashboard Overview page.
 *
 * Fetches GitHub status, billing usage, subscription plan,
 * recent activity, and repository summary when GitHub is connected.
 */

import type { OverviewData } from "../types/overview";
import { getUsageSummary } from "@/features/billing/server/usage";
import {
  getInstallationStatus,
  getUserInstallationId,
} from "@/features/github/server/installation";
import { getUserSubscription } from "@/features/billing/server/subscription";

import { getRecentReviewActivity } from "./activity";
import { getInstallationRepoSummary } from "./repo-summary";

/**
 * Gets all overview data for a signed-in user.
 *
 * If GitHub is not connected, repository data is not fetched.
 * The UI can show a "Connect GitHub" banner.
 *
 * @param userId - User's database ID.
 * @returns Data used by OverviewContent.
 */

export async function getOverview(userId: string): Promise<OverviewData> {
  // These queries run whether GitHub is connected or not.
  const installation = await getInstallationStatus(userId);
  const subscription = await getUserSubscription(userId);
  const usage = await getUsageSummary(userId);
  const recentActivity = await getRecentReviewActivity(userId);

  const base = {
    installation,
    reviewsUsed: usage.used,
    reviewsLimit: usage.limit,
    plan: subscription.plan,
    recentActivity,
  };

  if (!installation.connected) {
    return {
      ...base,
      repos: null,
    };
  }

  const installationId = await getUserInstallationId(userId);

  if (!installationId) {
    return {
      ...base,
      repos: null,
    };
  }

  const repos = await getInstallationRepoSummary(installationId);
  return {
    ...base,
    repos,
  };
}
