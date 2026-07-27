"use client";

import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import VerdictCard from "../components/VerdictCard";
import ConsensusPanel from "../components/Consensus";
import ConflictPanel from "../components/ConflictPanel";
import OpenQuestionsPanel from "../components/OpenQuestionsPanel";
import ClaimsPanel from "../components/ClaimsPanel";
import ResearchGapPanel from "../components/ResearchGapPanel";
import ResearchSummary from "../components/ResearchSummary";
import ExpandableSection from "../components/ExpandableSection";
import { SkeletonCard } from "../components/Skeleton";
import type { ResearchGap } from "../types/research";

interface TraceEvent {
  agent: string;
  content: unknown;
}

interface SourceEvent {
  title: string;
  url: string;
  content: string;
}

interface Claim {
  paper: string;
  topic: string;
  claim: string;
  evidence: string;
  limitations: string;
}

interface Agreement {
  papers: string[];
  claims: string[];
}

interface OpenQuestion {
  paper: string;
  question: string;
}

interface ResearchData {
  claims: Claim[];
  research_gaps: ResearchGap[];
  hypothesis_validation: {
    verdict: string;
    confidence: number;
    reasoning: string;
    supporting_evidence?: string[];
    contradicting_evidence?: string[];
  };
  conflicts: {
    agreements: Agreement[];
    conflicts: { papers: string[]; conflict: string }[];
    open_questions: OpenQuestion[];
  };
}

const EMPTY_DATA: ResearchData = {
  hypothesis_validation: {
    verdict: "",
    confidence: 0,
    reasoning: "",
  },
  conflicts: {
    agreements: [],
    conflicts: [],
    open_questions: [],
  },
  claims: [],
  research_gaps: [],
};

const EXAMPLE_QUERIES = [
  "Does intermittent fasting improve metabolic health in adults?",
  "What is the evidence for CRISPR off-target effects in clinical use?",
  "How effective are transformer models for protein structure prediction?",
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [trace, setTrace] = useState<TraceEvent[]>([]);
  const [sources, setSources] = useState<SourceEvent[]>([]);
  const [critic, setCritic] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [data, setData] = useState<ResearchData>(EMPTY_DATA);
  const abortRef = useRef<AbortController | null>(null);

  const agreements = Array.isArray(data.conflicts?.agreements)
    ? data.conflicts.agreements
    : [];
  const conflicts = Array.isArray(data.conflicts?.conflicts)
    ? data.conflicts.conflicts
    : [];
  const openQuestions = Array.isArray(data.conflicts?.open_questions)
    ? data.conflicts.open_questions
    : [];

  const handleStop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  };

  const handleSearch = async (overrideQuery?: string) => {
    const nextQuery = (overrideQuery ?? query).trim();
    if (!nextQuery) {
      setError("Please enter a research question");
      return;
    }

    if (overrideQuery) {
      setQuery(overrideQuery);
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setError("");
    setLoading(true);
    setHasStarted(true);
    setAnswer("");
    setTrace([]);
    setSources([]);
    setCritic("");
    setData(EMPTY_DATA);

    try {
      const res = await fetch(
        `http://localhost:8000/research?query=${encodeURIComponent(nextQuery)}`,
        { signal: controller.signal }
      );

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      if (!res.body) {
        setError("No response from server");
        setLoading(false);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      const processLine = (line: string) => {
        if (!line.startsWith("data: ")) return;

        try {
          const event = JSON.parse(line.slice(6));

          switch (event.type) {
            case "trace":
              setTrace((prev) => [
                ...prev,
                { agent: event.agent, content: event.content },
              ]);
              break;

            case "claims":
              setData((prev) => ({ ...prev, claims: event.data }));
              break;

            case "source":
              setSources((prev) => [
                ...prev,
                {
                  title: event.title,
                  url: event.url,
                  content: event.content,
                },
              ]);
              break;

            case "token":
              setAnswer((prev) => prev + event.content);
              break;

            case "critic":
              setCritic(event.content);
              break;

            case "hypothesis_validation":
              setData((prev) => ({
                ...prev,
                hypothesis_validation: event.data,
              }));
              break;

            case "conflicts":
              setData((prev) => ({
                ...prev,
                conflicts: {
                  agreements: event.data?.agreements ?? [],
                  conflicts: event.data?.conflicts ?? [],
                  open_questions: event.data?.open_questions ?? [],
                },
              }));
              break;

            case "research_gaps":
            case "gaps":
            case "research_gap":
              setData((prev) => ({
                ...prev,
                research_gaps: Array.isArray(event.data)
                  ? event.data
                  : Array.isArray(event.data?.gaps)
                    ? event.data.gaps
                    : [],
              }));
              break;

            default:
              break;
          }
        } catch (err) {
          console.error("Failed to parse SSE event:", err);
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          processLine(line);
        }
      }

      if (buffer.trim()) {
        processLine(buffer);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      console.error("Research failed:", err);
      setError(
        err instanceof Error ? err.message : "Failed to complete research"
      );
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setLoading(false);
    }
  };

  const showResults = hasStarted;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div
        className={`mx-auto px-6 transition-all duration-300 ${
          showResults
            ? "max-w-7xl py-8 md:py-10"
            : "max-w-3xl min-h-screen flex flex-col justify-center py-16"
        }`}
      >
        {/* HEADER */}
        <header className={`animate-fade-in ${showResults ? "mb-8" : "mb-10"}`}>
          <p className="text-sm font-medium tracking-wide text-blue-700 mb-2">
            Research synthesis
          </p>
          <h1
            className={`font-semibold tracking-tight text-slate-900 ${
              showResults ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl"
            }`}
          >
            Autonomous Research Engine
          </h1>
          <p
            className={`text-slate-600 mt-3 max-w-2xl leading-relaxed ${
              showResults ? "text-base" : "text-lg"
            }`}
          >
            Multi-agent analysis with claim extraction, conflict detection, and
            hypothesis validation.
          </p>
        </header>

        {/* QUERY */}
        <div
          className={`bg-white border border-slate-200 rounded-xl p-5 md:p-6 mb-6 animate-slide-in ${
            showResults ? "" : "shadow-sm"
          }`}
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              className="flex-1 border border-slate-200 rounded-lg px-4 py-3.5 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition text-slate-900 placeholder-slate-400"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !loading) {
                  void handleSearch();
                }
              }}
              placeholder="Ask a scientific research question..."
              disabled={loading}
              aria-label="Research question"
            />

            {loading ? (
              <button
                type="button"
                onClick={handleStop}
                className="px-6 py-3.5 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-lg transition flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Stop
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleSearch()}
                className="px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg transition flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Research
              </button>
            )}
          </div>

          {error && (
            <div className="mt-4 p-3.5 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm font-medium text-red-800">{error}</p>
            </div>
          )}

          {!showResults && (
            <div className="mt-5 flex flex-wrap gap-2">
              {EXAMPLE_QUERIES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => void handleSearch(example)}
                  className="text-left text-sm px-3 py-2 rounded-lg border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-800 hover:bg-blue-50 transition"
                >
                  {example}
                </button>
              ))}
            </div>
          )}
        </div>

        {!showResults && (
          <p className="text-center text-sm text-slate-500 animate-fade-in">
            Results stream in as agents extract claims, sources, and verdicts.
          </p>
        )}

        {/* RESULTS */}
        {showResults && (
          <div className="space-y-8 animate-fade-in">
            {loading && (
              <div className="flex items-center gap-2 text-sm text-blue-800 bg-blue-50 border border-blue-100 rounded-lg px-4 py-2.5 w-fit">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600" />
                </span>
                Research in progress — panels update as events arrive
              </div>
            )}

            <ResearchSummary
              claimsCount={data.claims.length}
              sourcesCount={sources.length}
              consensusCount={agreements.length}
              conflictCount={conflicts.length}
            />

            {/* Primary: verdict + report */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-6">
                {loading && !data.hypothesis_validation.verdict ? (
                  <SkeletonCard lines={5} />
                ) : data.hypothesis_validation.verdict ? (
                  <div className="animate-slide-in">
                    <VerdictCard
                      verdict={data.hypothesis_validation.verdict}
                      confidence={data.hypothesis_validation.confidence}
                      reasoning={data.hypothesis_validation.reasoning}
                    />
                  </div>
                ) : (
                  <div className="border border-slate-200 rounded-xl p-6 bg-white">
                    <p className="text-slate-500 text-sm">
                      Waiting for hypothesis validation…
                    </p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-slate-900">
                    Research Report
                  </h2>
                  {loading && answer && (
                    <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
                      Streaming
                    </span>
                  )}
                </div>

                <div className="prose prose-sm max-w-none min-h-[12rem]">
                  {loading && !answer ? (
                    <div className="space-y-3">
                      <div className="h-4 bg-slate-200 rounded animate-pulse" />
                      <div className="h-4 bg-slate-200 rounded animate-pulse w-5/6" />
                      <div className="h-4 bg-slate-200 rounded animate-pulse w-4/6" />
                    </div>
                  ) : answer ? (
                    <ReactMarkdown>{answer}</ReactMarkdown>
                  ) : (
                    <p className="text-slate-500 text-sm">
                      The written report will appear here as tokens stream in.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Secondary: consensus / conflicts / open questions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {loading &&
              agreements.length === 0 &&
              conflicts.length === 0 &&
              openQuestions.length === 0 ? (
                <>
                  <SkeletonCard lines={4} />
                  <SkeletonCard lines={4} />
                  <SkeletonCard lines={4} />
                </>
              ) : (
                <>
                  <div className="animate-slide-in">
                    <ConsensusPanel agreements={agreements} />
                  </div>
                  <div className="animate-slide-in">
                    <ConflictPanel conflicts={conflicts} />
                  </div>
                  <div className="animate-slide-in">
                    <OpenQuestionsPanel questions={openQuestions} />
                  </div>
                </>
              )}
            </div>

            {/* Claims & gaps */}
            {data.claims.length > 0 && (
              <div className="animate-slide-in">
                <ClaimsPanel claims={data.claims} />
              </div>
            )}

            {data.research_gaps.length > 0 && (
              <div className="animate-slide-in">
                <ResearchGapPanel gaps={data.research_gaps} />
              </div>
            )}

            {critic && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 animate-slide-in">
                <h2 className="text-xl font-semibold mb-4 text-slate-900">
                  Critic Evaluation
                </h2>
                <div className="text-slate-700 leading-relaxed text-sm whitespace-pre-wrap">
                  {critic}
                </div>
              </div>
            )}

            {/* Tertiary: collapsible trace + sources */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <ExpandableSection
                title="Agent Trace"
                badge={trace.length > 0 ? String(trace.length) : undefined}
                defaultOpen={loading && trace.length > 0}
              >
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {loading && trace.length === 0 ? (
                    <p className="text-slate-500 text-sm">Processing agents…</p>
                  ) : trace.length === 0 ? (
                    <p className="text-slate-500 text-sm">No agent trace yet</p>
                  ) : (
                    trace.map((t, index) => (
                      <div
                        key={`${t.agent}-${index}`}
                        className="border-l-2 border-blue-500 pl-3 py-1"
                      >
                        <div className="font-semibold capitalize text-blue-800 text-sm">
                          {t.agent}
                        </div>
                        <div className="text-xs text-slate-600 mt-1 line-clamp-2">
                          {typeof t.content === "string"
                            ? t.content
                            : JSON.stringify(t.content).substring(0, 100)}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ExpandableSection>

              <ExpandableSection
                title="Sources"
                badge={sources.length > 0 ? String(sources.length) : undefined}
                defaultOpen={sources.length > 0}
              >
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {loading && sources.length === 0 ? (
                    <p className="text-slate-500 text-sm">Loading sources…</p>
                  ) : sources.length === 0 ? (
                    <p className="text-slate-500 text-sm">No sources found</p>
                  ) : (
                    sources.map((source, index) => (
                      <a
                        key={`${source.url}-${index}`}
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-slate-200 rounded-lg p-3 hover:bg-slate-50 hover:border-blue-200 transition block group"
                      >
                        <p className="font-semibold text-blue-700 group-hover:text-blue-800 text-sm line-clamp-2">
                          {source.title}
                        </p>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                          {source.content}
                        </p>
                      </a>
                    ))
                  )}
                </div>
              </ExpandableSection>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
