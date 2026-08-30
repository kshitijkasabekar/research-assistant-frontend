/**
 * Utility functions for UI formatting and display
 */

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function getConfidenceColor(
  confidence: number
): "green" | "blue" | "yellow" | "red" {
  if (confidence >= 0.8) return "green";
  if (confidence >= 0.6) return "blue";
  if (confidence >= 0.4) return "yellow";
  return "red";
}

export function getSourceTypeBadgeClass(
  sourceType: string
): "arxiv" | "web" | "other" {
  if (sourceType === "arxiv") return "arxiv";
  if (sourceType === "web") return "web";
  return "other";
}

export function formatTraceContent(content: string | string[]): string {
  if (typeof content === "string") return content;
  return content.join(" · ");
}

export function highlightKeywords(
  text: string,
  keywords: string[]
): string {
  let result = text;
  keywords.forEach((keyword) => {
    const regex = new RegExp(`\\b${keyword}\\b`, "gi");
    result = result.replace(
      regex,
      `<mark style="background-color: yellow; padding: 0 2px;">$&</mark>`
    );
  });
  return result;
}
