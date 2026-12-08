/**
Gets all pull requests for an installation.

Groups pull requests by repository so the UI can show
each repository in a separate card with its pull requests.
*/

import type {
  PullRequestItem,
  PullRequestStatus,
  RepoPullRequests,
} from "../types/pull-request";
import { prisma } from "@/lib/db";

/** Defines the structure of a pull request record returned by Prisma. */
type PullRequestRecord = {
  id: string;
  repoFullName: string;
  prNumber: number;
  title: string;
  authorLogin: string | null;
  baseBranch: string;
  status: string;
  reviewComment: string | null;
  reviewedAt: Date | null;
  createdAt: Date;
};

/**
Converts a database record into a PullRequestItem.

@param record - Pull request data from Prisma.
@returns Pull request data with dates in ISO string format.
*/

function toPullRequestItem(record: PullRequestRecord): PullRequestItem {
  return {
    id: record.id,
    prNumber: record.prNumber,
    title: record.title,
    authorLogin: record.authorLogin,
    baseBranch: record.baseBranch,
    status: record.status as PullRequestStatus,
    reviewComment: record.reviewComment,
    reviewedAt: record.reviewedAt?.toISOString() ?? null,
    createdAt: record.createdAt.toISOString(),
  };
}

/**
 * Gets all pull requests for an installation and groups them by repository.
 *
 * @param installationId - The current user's GitHub App installation ID.
 * @returns Repository groups with their pull requests, sorted by newest first.
 */

export async function getPullRequestsByRepo(
  installationId: number,
): Promise<RepoPullRequests[]> {
  const records = await prisma.pullRequest.findMany({
    where: { installationId },
    orderBy: { updatedAt: "desc" },
  });

  const groups: RepoPullRequests[] = [];

  // Loop through each PR once. Add it to an existing group or create a new group.
  for (const record of records) {
    let group = groups.find((g) => g.repoFullName === record.repoFullName);

    if (!group) {
      group = { repoFullName: record.repoFullName, pullRequests: [] };
      groups.push(group);
    }

    group.pullRequests.push(toPullRequestItem(record));
  }

  return groups;
}
