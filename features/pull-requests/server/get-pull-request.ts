/**

Fetches a single pull request from the database.

Checks that the pull request belongs to the current user's installation.

Returns null if the PR is not found or does not belong to the user.
*/

import { prisma } from "@/lib/db";

/**

Fetches a pull request using its ID.

@param installationId - The current user's GitHub App installation ID.

@param pullRequestId - The pull request's database ID from the URL.

@returns The pull request record, or null if it is not found or does not belong to the user.
*/

export async function getPullRequestById(
  installationId: number,
  pullRequestId: string,
) {
  const pullRequest = await prisma.pullRequest.findUnique({
    where: { id: pullRequestId },
  });

  // Reject cross-tenant access — installationId must match the row
  if (!pullRequest || pullRequest.installationId !== installationId) {
    return null;
  }

  return pullRequest;
}
