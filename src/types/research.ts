export interface Claim {
  paper: string;
  topic: string;
  claim: string;
  evidence: string;
  limitations: string;
}

export interface Agreement {
  papers: string[];
  claims: string[];
}

export interface ConflictItem {
  papers: string[];
  conflict: string;
}

export interface OpenQuestion {
  paper: string;
  question: string;
}

export interface ConflictAnalysis {
  agreements: Agreement[];
  conflicts: ConflictItem[];
  open_questions: OpenQuestion[];
}

export interface HypothesisValidation {
  verdict: string;
  confidence: number;
  reasoning: string;
  supporting_evidence?: string[];
  contradicting_evidence?: string[];
}

export interface ResearchGap {
  title: string;
  description: string;
  importance: string;
  possible_future_work: string;
}

export interface MemoryHit {
  query: string;
  answer: string;
  distance?: number;
}

export interface Source {
  title: string;
  url: string;
  source_type: "arxiv" | "web" | string;
  content: string;
}

export interface TraceEvent {
  agent: string;
  content: string | string[];
}

export interface HistoryItem {
  query: string;
  answer: string;
}

export interface ResearchState {
  answer: string;
  trace: TraceEvent[];
  sources: Source[];
  critic: string;
  confidence: number | null;
  retryCount: number;
  memory: MemoryHit[];
  claims: Claim[];
  research_gaps: ResearchGap[];
  hypothesis_validation: HypothesisValidation;
  conflicts: ConflictAnalysis;
}

export type ResearchEvent =
  | { type: "trace"; agent: string; content: string | string[] }
  | {
      type: "memory";
      data: Array<{ query: string; answer: string; distance?: number }>;
    }
  | {
      type: "source";
      title: string;
      url: string;
      source_type: "arxiv" | "web" | string;
      content: string;
    }
  | { type: "claims"; data: unknown[] }
  | {
      type: "conflicts";
      data: {
        agreements?: unknown[];
        conflicts?: unknown[];
        open_questions?: unknown[];
      };
    }
  | { type: "research_gaps"; data: unknown[] }
  | {
      type: "hypothesis_validation";
      data: {
        verdict?: string;
        confidence?: number;
        supporting_evidence?: unknown[];
        contradicting_evidence?: unknown[];
        reasoning?: string;
      };
    }
  | { type: "token"; content: string }
  | { type: "critic"; content: string }
  | { type: "confidence"; content: number; retry_count?: number }
  | { type: "done" };

export const EMPTY_HYPOTHESIS: HypothesisValidation = {
  verdict: "",
  confidence: 0,
  reasoning: "",
};

export const EMPTY_CONFLICTS: ConflictAnalysis = {
  agreements: [],
  conflicts: [],
  open_questions: [],
};

export const EMPTY_RESEARCH_STATE: ResearchState = {
  answer: "",
  trace: [],
  sources: [],
  critic: "",
  confidence: null,
  retryCount: 0,
  memory: [],
  claims: [],
  research_gaps: [],
  hypothesis_validation: EMPTY_HYPOTHESIS,
  conflicts: EMPTY_CONFLICTS,
};
