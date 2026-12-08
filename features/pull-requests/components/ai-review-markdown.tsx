"use client";
/**
 * Displays AI-generated code review text as formatted Markdown.
 *
 * Uses Streamdown to display Markdown and highlight code.
 * Uses "use client" because Streamdown runs in the browser.
 */

import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";
import "streamdown/styles.css";

/**
 * Shows the AI review comment with proper Markdown formatting.
 *
 * @param review - The review text stored in the database.
 * @returns A styled container with the review content.
 */

export function AiReviewMarkdown({ review }: { review: string }) {
  return (
    <Streamdown plugins={{ code }} className="text-sm leading-relaxed">
      {review}
    </Streamdown>
  );
}
