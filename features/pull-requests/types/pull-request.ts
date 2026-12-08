/**

Defines the types used for pull request list and detail pages.

Status values match the status column in the database.
Dates are stored as ISO strings when passed to client components.
*/

/** Shows the steps of an AI review from webhook to completion. */
export type PullRequestStatus =
  | "pending"
  | "processing"
  | "reviewed"
  | "rate_limited";

/** Defines the data for one pull request shown in the list and detail pages. */
export type PullRequestItem = {
  id: string;
  prNumber: number;
  title: string;
  authorLogin: string | null;
  baseBranch: string;
  status: PullRequestStatus;
  reviewComment: string | null;
  reviewedAt: string | null;
  createdAt: string;
};

export type RepoPullRequests = {
  repoFullName: string;
  pullRequests: PullRequestItem[];
};



