"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import AuthGuard from "../components/AuthGuard";
import VerdictCard from "../components/VerdictCard";
import ConsensusPanel from "../components/Consensus";
import ConflictPanel from "../components/ConflictPanel";
import OpenQuestionsPanel from "../components/OpenQuestionsPanel";
import ClaimsPanel from "../components/ClaimsPanel";
import ResearchGapPanel from "../components/ResearchGapPanel";
import ResearchSummary from "../components/ResearchSummary";
import ExpandableSection from "../components/ExpandableSection";
import MemoryPanel from "../components/MemoryPanel";
import HistoryPanel from "../components/HistoryPanel";
import { SkeletonCard } from "../components/Skeleton";
import { useAuth } from "../context/AuthContext";
import { useResearchStream } from "../hooks/useResearchStream";
import {
  formatTraceContent,
  getSourceTypeBadgeClass,
} from "../services/utils";

const EXAMPLE_QUERIES = [
  "Does intermittent fasting improve metabolic health in adults?",
  "What is the evidence for CRISPR off-target effects in clinical use?",
  "How effective are transformer models for protein structure prediction?",
];

const SOURCE_BADGE_STYLES = {
  arxiv: "bg-orange-100 text-orange-800",
  web: "bg-emerald-100 text-emerald-800",
  other: "bg-slate-100 text-slate-700",
} as const;

export default function Home() {
  const [query, setQuery] = useState("");
  const { username, logout } = useAuth();
  const { loading, error, hasStarted, state, setError, start, stop } =
    useResearchStream();

  const agreements = state.conflicts.agreements;
  const conflicts = state.conflicts.conflicts;
  const openQuestions = state.conflicts.open_questions;

  const handleSearch = async (overrideQuery?: string) => {
    const nextQuery = (overrideQuery ?? query).trim();
    if (!nextQuery) {
      setError("Please enter a research question");
      return;
    }

    if (overrideQuery) {
      setQuery(overrideQuery);
    }

    await start(nextQuery);
  };

  const showResults = hasStarted;
  const isRetrying = loading && state.retryCount > 0;
  const maxRetries = 2;

  return (
    <AuthGuard>
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div
        className={`mx-auto px-6 transition-all duration-300 ${
          showResults
            ? "max-w-7xl py-8 md:py-10"
            : "max-w-3xl min-h-screen flex flex-col justify-center py-16"
        }`}
      >
        <header className={`animate-fade-in ${showResults ? "mb-8" : "mb-10"}`}>
          <div className="flex items-start justify-between gap-4 mb-2">
            <p className="text-sm font-medium tracking-wide text-blue-700">
              Research synthesis
            </p>
            <div className="flex items-center gap-3 shrink-0">
              {username && (
                <span className="text-sm text-slate-600 truncate max-w-[10rem] sm:max-w-xs">
                  {username}
                </span>
              )}
              <button
                type="button"
                onClick={logout}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 bg-white transition"
              >
                Log out
              </button>
            </div>
          </div>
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
                onClick={stop}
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
          <div className="space-y-6 animate-fade-in">
            <p className="text-center text-sm text-slate-500">
              Results stream in as agents extract claims, sources, and verdicts.
            </p>
            <HistoryPanel onSelectQuery={(q) => void handleSearch(q)} />
          </div>
        )}

        {showResults && (
          <div className="space-y-8 animate-fade-in">
            {loading && (
              <div className="flex flex-wrap items-center gap-2 text-sm text-blue-800 bg-blue-50 border border-blue-100 rounded-lg px-4 py-2.5 w-fit">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600" />
                </span>
                {isRetrying ? (
                  <>
                    Retry {state.retryCount}/{maxRetries} — refining analysis
                    after low confidence
                  </>
                ) : (
                  <>Research in progress — panels update as events arrive</>
                )}
                {state.confidence != null && (
                  <span className="text-xs font-medium bg-white/80 px-2 py-0.5 rounded border border-blue-200">
                    Confidence: {Math.round(state.confidence * 100)}%
                  </span>
                )}
              </div>
            )}

            {state.memory.length > 0 && <MemoryPanel items={state.memory} />}

            <ResearchSummary
              claimsCount={state.claims.length}
              sourcesCount={state.sources.length}
              consensusCount={agreements.length}
              conflictCount={conflicts.length}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-6">
                {loading && !state.hypothesis_validation.verdict ? (
                  <SkeletonCard lines={5} />
                ) : state.hypothesis_validation.verdict ? (
                  <div className="animate-slide-in">
                    <VerdictCard
                      verdict={state.hypothesis_validation.verdict}
                      confidence={state.hypothesis_validation.confidence}
                      reasoning={state.hypothesis_validation.reasoning}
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
                <h2 className="text-xl font-semibold text-slate-900 mb-4">
                  Research Report
                </h2>

                <div className="prose prose-sm max-w-none min-h-[12rem]">
                  {loading && !state.answer ? (
                    <div className="space-y-3">
                      <div className="h-4 bg-slate-200 rounded animate-pulse" />
                      <div className="h-4 bg-slate-200 rounded animate-pulse w-5/6" />
                      <div className="h-4 bg-slate-200 rounded animate-pulse w-4/6" />
                    </div>
                  ) : state.answer ? (
                    <ReactMarkdown>{state.answer}</ReactMarkdown>
                  ) : (
                    <p className="text-slate-500 text-sm">
                      The written report will appear here when synthesis
                      completes.
                    </p>
                  )}
                </div>
              </div>
            </div>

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

            {state.claims.length > 0 && (
              <div className="animate-slide-in">
                <ClaimsPanel claims={state.claims} />
              </div>
            )}

            {state.research_gaps.length > 0 && (
              <div className="animate-slide-in">
                <ResearchGapPanel gaps={state.research_gaps} />
              </div>
            )}

            {state.critic && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 animate-slide-in">
                <h2 className="text-xl font-semibold mb-4 text-slate-900">
                  Critic Evaluation
                </h2>
                <div className="text-slate-700 leading-relaxed text-sm whitespace-pre-wrap">
                  {state.critic}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <ExpandableSection
                title="Agent Trace"
                badge={
                  state.trace.length > 0 ? String(state.trace.length) : undefined
                }
                defaultOpen={loading && state.trace.length > 0}
              >
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {loading && state.trace.length === 0 ? (
                    <p className="text-slate-500 text-sm">Processing agents…</p>
                  ) : state.trace.length === 0 ? (
                    <p className="text-slate-500 text-sm">No agent trace yet</p>
                  ) : (
                    state.trace.map((t, index) => (
                      <div
                        key={`${t.agent}-${index}`}
                        className="border-l-2 border-blue-500 pl-3 py-1"
                      >
                        <div className="font-semibold capitalize text-blue-800 text-sm">
                          {t.agent}
                        </div>
                        {Array.isArray(t.content) ? (
                          <ul className="text-xs text-slate-600 mt-1 list-disc list-inside space-y-0.5">
                            {t.content.map((item, i) => (
                              <li key={i} className="line-clamp-2">
                                {item}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <div className="text-xs text-slate-600 mt-1 line-clamp-3">
                            {formatTraceContent(t.content)}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </ExpandableSection>

              <ExpandableSection
                title="Sources"
                badge={
                  state.sources.length > 0
                    ? String(state.sources.length)
                    : undefined
                }
                defaultOpen={state.sources.length > 0}
              >
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {loading && state.sources.length === 0 ? (
                    <p className="text-slate-500 text-sm">Loading sources…</p>
                  ) : state.sources.length === 0 ? (
                    <p className="text-slate-500 text-sm">No sources found</p>
                  ) : (
                    state.sources.map((source, index) => {
                      const badgeKind = getSourceTypeBadgeClass(
                        source.source_type
                      );
                      return (
                        <a
                          key={`${source.url}-${index}`}
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-slate-200 rounded-lg p-3 hover:bg-slate-50 hover:border-blue-200 transition block group"
                        >
                          <div className="flex items-start gap-2">
                            <p className="font-semibold text-blue-700 group-hover:text-blue-800 text-sm line-clamp-2 flex-1">
                              {source.title}
                            </p>
                            <span
                              className={`shrink-0 text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded ${SOURCE_BADGE_STYLES[badgeKind]}`}
                            >
                              {source.source_type || "source"}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                            {source.content}
                          </p>
                        </a>
                      );
                    })
                  )}
                </div>
              </ExpandableSection>
            </div>

            <HistoryPanel onSelectQuery={(q) => void handleSearch(q)} />
          </div>
        )}
      </div>
    </main>
    </AuthGuard>
  );
}
