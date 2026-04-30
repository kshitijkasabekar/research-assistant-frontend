export interface Source {
  title: string;
  url: string;
  snippet: string;
}

export interface TraceStep {
  agent: string;
  output: string;
}

export interface ResearchResponse {
  answer: string;
  sources: Source[];
  trace: TraceStep[];
  confidence: number;
  metrics: {
    latency: number;
    sources_used: number;
  };
}