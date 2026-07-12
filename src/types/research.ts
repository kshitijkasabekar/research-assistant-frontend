export interface Claim {
  paper: string;
  topic: string;
  claim: string;
  evidence: string;
  limitations: string;
}

export interface ConflictAnalysis {
  agreements: string[];
  conflicts: string[];
  open_questions: string[];
}

export interface HypothesisValidation {
  verdict: string;
  confidence: number;
  reasoning: string;
  supporting_evidence: string[];
  contradicting_evidence: string[];
}

export interface ResearchResponse {
  claims: Claim[];
  conflicts: ConflictAnalysis;
  hypothesis_validation: HypothesisValidation;
  answer: string;
  critique: string;
}

export interface ResearchGap {
    title: string;
    description: string;
    importance: string;
    possible_future_work: string;
}