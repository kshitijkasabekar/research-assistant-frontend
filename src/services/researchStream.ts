import type {
  Claim,
  ResearchEvent,
  ResearchGap,
  ResearchState,
  Source,
} from "../types/research";
import {
  EMPTY_CONFLICTS,
  EMPTY_HYPOTHESIS,
  EMPTY_RESEARCH_STATE,
} from "../types/research";
import {
  getAuthHeaders,
  notifyUnauthorized,
  UnauthorizedError,
} from "./auth";
import { getApiUrl } from "./config";

function normalizeResearchEvent(
  raw: Record<string, unknown>
): ResearchEvent | null {
  const type = raw.type as string | undefined;
  if (!type) return null;

  if (type === "gaps" || type === "research_gap") {
    return {
      type: "research_gaps",
      data: Array.isArray(raw.data)
        ? raw.data
        : Array.isArray((raw.data as { gaps?: unknown[] })?.gaps)
          ? (raw.data as { gaps: unknown[] }).gaps
          : [],
    };
  }

  return raw as ResearchEvent;
}

export function dedupeSource(sources: Source[], incoming: Source): Source[] {
  const key = incoming.url || incoming.title;
  if (!key) return [...sources, incoming];

  const exists = sources.some(
    (s) => s.url === incoming.url || s.title === incoming.title
  );
  if (exists) return sources;
  return [...sources, incoming];
}

export function applyResearchEvent(
  state: ResearchState,
  event: ResearchEvent
): ResearchState {
  switch (event.type) {
    case "trace":
      return {
        ...state,
        trace: [...state.trace, { agent: event.agent, content: event.content }],
      };

    case "memory":
      return { ...state, memory: event.data };

    case "source":
      return {
        ...state,
        sources: dedupeSource(state.sources, {
          title: event.title,
          url: event.url,
          source_type: event.source_type,
          content: event.content,
        }),
      };

    case "claims":
      return {
        ...state,
        claims: event.data as Claim[],
      };

    case "conflicts":
      return {
        ...state,
        conflicts: {
          agreements: (event.data?.agreements ?? []) as ResearchState["conflicts"]["agreements"],
          conflicts: (event.data?.conflicts ?? []) as ResearchState["conflicts"]["conflicts"],
          open_questions: (event.data?.open_questions ?? []) as ResearchState["conflicts"]["open_questions"],
        },
      };

    case "research_gaps":
      return {
        ...state,
        research_gaps: event.data as ResearchGap[],
      };

    case "hypothesis_validation":
      return {
        ...state,
        hypothesis_validation: {
          verdict: event.data.verdict ?? "",
          confidence: event.data.confidence ?? 0,
          reasoning: event.data.reasoning ?? "",
          supporting_evidence: event.data.supporting_evidence as
            | string[]
            | undefined,
          contradicting_evidence: event.data.contradicting_evidence as
            | string[]
            | undefined,
        },
      };

    case "token":
      return { ...state, answer: event.content };

    case "critic":
      return { ...state, critic: event.content };

    case "confidence":
      return {
        ...state,
        confidence: event.content,
        retryCount: event.retry_count ?? state.retryCount,
      };

    case "done":
      return state;

    default:
      return state;
  }
}

export function parseSSEChunk(
  buffer: string,
  onEvent: (event: ResearchEvent) => void
): string {
  const parts = buffer.split("\n\n");
  const remainder = parts.pop() ?? "";

  for (const part of parts) {
    for (const line of part.split("\n")) {
      if (!line.startsWith("data: ")) continue;

      try {
        const raw = JSON.parse(line.slice(6)) as Record<string, unknown>;
        const event = normalizeResearchEvent(raw);
        if (event) onEvent(event);
      } catch (err) {
        console.error("Failed to parse SSE event:", err);
      }
    }
  }

  return remainder;
}

export type StreamResearchOptions = {
  query: string;
  signal: AbortSignal;
  onEvent: (event: ResearchEvent) => void;
  onError: (message: string) => void;
  onComplete: () => void;
};

export async function streamResearch({
  query,
  signal,
  onEvent,
  onError,
  onComplete,
}: StreamResearchOptions): Promise<void> {
  let completed = false;

  const finish = () => {
    if (!completed) {
      completed = true;
      onComplete();
    }
  };

  try {
    const res = await fetch(
      `${getApiUrl()}/research?query=${encodeURIComponent(query)}`,
      {
        signal,
        headers: {
          ...getAuthHeaders(),
          Accept: "text/event-stream",
        },
      }
    );

    if (res.status === 401) {
      notifyUnauthorized();
      onError(new UnauthorizedError().message);
      finish();
      return;
    }

    if (!res.ok) {
      onError(`Server error: ${res.status}`);
      finish();
      return;
    }

    if (!res.body) {
      onError("No response from server");
      finish();
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      buffer = parseSSEChunk(buffer, (event) => {
        onEvent(event);
        if (event.type === "done") {
          finish();
        }
      });
    }

    if (buffer.trim()) {
      parseSSEChunk(buffer + "\n\n", (event) => {
        onEvent(event);
        if (event.type === "done") {
          finish();
        }
      });
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      return;
    }
    console.error("Research stream failed:", err);
    onError(
      err instanceof Error ? err.message : "Failed to complete research"
    );
  } finally {
    finish();
  }
}

export function createInitialResearchState(): ResearchState {
  return {
    ...EMPTY_RESEARCH_STATE,
    hypothesis_validation: { ...EMPTY_HYPOTHESIS },
    conflicts: { ...EMPTY_CONFLICTS },
  };
}
