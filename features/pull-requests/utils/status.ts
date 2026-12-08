/**
 * Defines readable labels and badge colors for PR statuses.
 *
 * Keeps status display consistent across pages.
 */

import type { PullRequestStatus } from "../types/pull-request";

/** Display text for each `PullRequestStatus` value. */
export const PR_STATUS_LABELS: Record<PullRequestStatus, string> = {
  pending: "Pending",
  processing: "Reviewing…",
  reviewed: "Reviewed",
  rate_limited: "Rate limited",
};

/**
 * Returns a badge tone based on the PR status.
 *
 * @param status - Current PR status.
 * @returns The badge tone used for styling.
 */

export function getPrStatusTone(
  status: PullRequestStatus,
): "neutral" | "info" | "success" | "danger" {
  if (status === "reviewed") {
    return "success";
  }

  if (status === "processing") {
    return "info";
  }

  if (status === "rate_limited") {
    return "danger";
  }

  return "neutral";
}
