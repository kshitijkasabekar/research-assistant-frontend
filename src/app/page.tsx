"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import VerdictCard from "../components/VerdictCard";
import ConsensusPanel from "../components/Consensus";
import ConflictPanel from "../components/ConflictPanel";
import OpenQuestionsPanel from "../components/OpenQuestionsPanel";
import ClaimsPanel from "../components/ClaimsPanel";
import ResearchGapPanel from "../components/ResearchGapPanel";
import { SkeletonCard } from "../components/Skeleton";
import type { ResearchGap } from "../types/research";

interface TraceEvent {
  agent: string;
  content: any;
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
    conflicts: any[];
    open_questions: OpenQuestion[];
  };
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");

  const [trace, setTrace] = useState<TraceEvent[]>([]);
  const [sources, setSources] = useState<SourceEvent[]>([]);
  const [critic, setCritic] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<ResearchData>({
    hypothesis_validation: {
      verdict: "",
      confidence: 0,
      reasoning: "",
    },
    conflicts: {
      agreements: [] as Agreement[],
      conflicts: [],
      open_questions: [] as OpenQuestion[],
    },
    claims: [],
    research_gaps: [],
  });

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Please enter a research question");
      return;
    }

    setError("");
    setLoading(true);

    setAnswer("");
    setTrace([]);
    setSources([]);
    setCritic("");

    setData({
      hypothesis_validation: {
        verdict: "",
        confidence: 0,
        reasoning: "",
      },

      conflicts: {
        agreements: [] as Agreement[],
        conflicts: [],
        open_questions: [] as OpenQuestion[],
      },
      claims: [],
      research_gaps: [],
    });

    try {
      const res = await fetch(
        `http://localhost:8000/research?query=${encodeURIComponent(query)}`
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
                {
                  agent: event.agent,
                  content: event.content,
                },
              ]);
              break;

            case "claims":
              setData((prev) => ({
                ...prev,
                claims: event.data,
              }));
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
              console.log("Received conflicts:", event.data);
              setData((prev) => ({
                ...prev,
                conflicts: event.data,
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

      // Flush any remaining buffered line after the stream ends
      if (buffer.trim()) {
        processLine(buffer);
      }
    } catch (err) {
      console.error("Research failed:", err);
      setError(
        err instanceof Error ? err.message : "Failed to complete research"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-3">
            Autonomous Research Engine
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl">
            Multi-agent system for scientific research analysis with claim
            extraction, conflict analysis, and hypothesis validation.
          </p>
        </div>

        {/* QUERY INPUT */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              className="flex-1 border-2 border-gray-200 rounded-lg p-4 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition text-gray-900 placeholder-gray-400"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setError("");
              }}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Ask a scientific research question..."
              disabled={loading}
            />

            <button
              onClick={handleSearch}
              disabled={loading}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap shadow-md hover:shadow-lg"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Researching...
                </>
              ) : (
                <>
                  <span>🔍</span>
                  Research
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">⚠️</span>
              <div>
                <p className="text-sm font-semibold text-red-800">{error}</p>
              </div>
            </div>
          )}
        </div>

        {/* ANALYSIS DASHBOARD */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {loading && !data.hypothesis_validation.verdict ? (
            <>
              <SkeletonCard lines={5} />
              <SkeletonCard lines={4} />
            </>
          ) : (
            <>
              {data.hypothesis_validation.verdict ? (
                <VerdictCard
                  verdict={data.hypothesis_validation.verdict}
                  confidence={data.hypothesis_validation.confidence}
                  reasoning={data.hypothesis_validation.reasoning}
                />
              ) : (
                !loading && (
                  <div className="border border-gray-200 rounded-lg p-6 bg-white text-center">
                    <p className="text-gray-500">
                      Enter a research question to start
                    </p>
                  </div>
                )
              )}

              {data.conflicts.conflicts && data.conflicts.conflicts.length > 0 ? (
                <ConflictPanel conflicts={data.conflicts.conflicts} />
              ) : (
                <ConflictPanel conflicts={[]} />
              )}
            </>
          )}

          {loading && trace.length === 0 ? (
            <SkeletonCard lines={3} />
          ) : (
            <OpenQuestionsPanel
              questions={data.conflicts.open_questions}
            />
          )}
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* TRACE */}
          <div className="lg:col-span-3 bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Agent Trace 🤖
            </h2>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {loading && trace.length === 0 ? (
                <div className="text-center py-8">
                  <div className="animate-spin text-2xl mb-2">⚙️</div>
                  <p className="text-gray-500 text-sm">Processing...</p>
                </div>
              ) : trace.length === 0 ? (
                <p className="text-gray-500 text-sm">No agent trace yet</p>
              ) : (
                trace.map((t, index) => (
                  <div
                    key={index}
                    className="border-l-4 border-blue-500 pl-3 py-1"
                  >
                    <div className="font-semibold capitalize text-blue-700 text-sm">
                      {t.agent}
                    </div>

                    <div className="text-xs text-gray-600 mt-1 line-clamp-2">
                      {typeof t.content === "string"
                        ? t.content
                        : JSON.stringify(t.content).substring(0, 100)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* REPORT */}
          <div className="lg:col-span-6 bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Research Report 📊
            </h2>

            <div className="prose prose-sm max-w-none">
              {loading && !answer ? (
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6" />
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6" />
                </div>
              ) : answer ? (
                <ReactMarkdown>{answer}</ReactMarkdown>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">
                    Run a search to generate the research report
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* SOURCES */}
          <div className="lg:col-span-3 bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Sources 📚
            </h2>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {loading && sources.length === 0 ? (
                <p className="text-gray-500 text-sm">Loading sources...</p>
              ) : sources.length === 0 ? (
                <p className="text-gray-500 text-sm">No sources found</p>
              ) : (
                sources.map((source, index) => (
                  <a
                    key={index}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-blue-200 rounded-lg p-3 hover:bg-blue-50 transition block group"
                  >
                    <p className="font-semibold text-blue-600 group-hover:text-blue-700 text-sm line-clamp-2">
                      {source.title}
                    </p>

                    <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                      {source.content}
                    </p>
                  </a>
                ))
              )}
            </div>
          </div>
        </div>

        {/* CLAIMS PANEL */}
        {data.claims.length > 0 && (
          <div className="mt-8">
            <ClaimsPanel claims={data.claims} />
          </div>
        )}

        {/* RESEARCH GAPS */}
        {data.research_gaps.length > 0 && (
          <div className="mt-8">
            <ResearchGapPanel gaps={data.research_gaps} />
          </div>
        )}

        {/* CRITIC */}
        {critic && (
          <div className="mt-8 bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              Critic Evaluation 📝
            </h2>

            <div className="text-gray-700 leading-relaxed text-sm whitespace-pre-wrap">
              {critic}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}