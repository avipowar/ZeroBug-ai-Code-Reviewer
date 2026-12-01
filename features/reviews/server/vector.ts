import type { CodeChunk } from "../types/review";
import { getPineconeIndex } from "@/features/pinecone/client";

const CONTEXT_RESULTS = 10;

export function buildPrNamespaces(repoFullName: string, prNumber: number) {
  return `${repoFullName.replace("/", "--")}--pr-${prNumber}`;
}

export async function saveChunksToPinecone(
  namespace: string,
  chunks: CodeChunk[],
) {
  const index = getPineconeIndex();

  const documents = chunks.map((chunk) => ({
    _id: chunk.id,
    chunk_text: chunk.text,
    filePath: chunk.filePath,
  }));

  // namespace() scopes vectors so this PR never mixes with repo-wide sync data
  await index.namespace(namespace).documents.upsert({ documents });
}

export async function searchPrContext(namespace: string, query: string) {
  const index = getPineconeIndex();

  const response = await index.namespace(namespace).documents.search({
    scoreBy: [
      {
        type: "embed",
        field: "chunk_text",
        query,
      },
    ],
    topK: CONTEXT_RESULTS,
    includeFields: ["chunk_text", "filePath"],
  });

  const snippets: string[] = [];

  for (const hit of response.matches ?? []) {
    const record = hit as {
      fields?: { chunk_text?: string; filePath?: string };
      document?: { chunk_text?: string; filePath?: string };
      chunk_text?: string;
      filePath?: string;
    };

    const chunkText =
      record.fields?.chunk_text ??
      record.document?.chunk_text ??
      record.chunk_text;

    const filePath =
      record.fields?.filePath ??
      record.document?.filePath ??
      record.filePath ??
      "unknown";

    if (!chunkText) {
      continue;
    }

    snippets.push(`File: ${filePath}\n${chunkText}`);
  }
  return snippets;
}
