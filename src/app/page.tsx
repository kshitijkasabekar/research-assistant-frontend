"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import VerdictCard from "../components/VerdictCard";
import ConsensusPanel from "../components/Consensus";
import ConflictPanel from "../components/ConflictPanel";
import OpenQuestionsPanel from "../components/OpenQuestionsPanel";
import ClaimsPanel from "../components/ClaimsPanel";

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

interface ResearchData {
  claims: Claim[];
  
  hypothesis_validation: {
    verdict: string;
    confidence: number;
    reasoning: string;
    supporting_evidence?: string[];
    contradicting_evidence?: string[];
  };

  conflicts: {
    agreements: string[];
    conflicts: string[];
    open_questions: string[];
  };
}

interface Agreement {
  papers: string[];
  claims: string[];
}

interface OpenQuestion {
  topic: string;
  questions: string[];
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");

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
      agreements: [],
      conflicts: [],
      open_questions: [],
    },
    claims: [],
  });

  const handleSearch = async () => {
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
        agreements: [],
        conflicts: [],
        open_questions: [],
      },
      claims: [],
    });

    const res = await fetch(
      `http://localhost:8000/research?query=${encodeURIComponent(query)}`
    );

    if (!res.body) {
      setLoading(false);
      return;
    }

    const reader = res.body.getReader();

    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value);

      const lines = chunk.split("\n");

      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;

        try {
          const event = JSON.parse(
            line.replace("data: ", "")
          );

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
                hypothesis_validation:
                  event.data,
              }));

              break;

            case "conflicts":

              setData((prev) => ({
                ...prev,
                conflicts: event.data,
              }));

              break;

            default:
              break;
          }

        } catch (err) {
          console.error("Failed to parse SSE event:", err);
        }
      }
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <h1 className="text-4xl font-bold mb-2">
          Autonomous Scientific Reasoning Engine
        </h1>

        <p className="text-gray-600 mb-8">
          Multi-Agent Research System with
          Claim Extraction, Conflict Analysis,
          Hypothesis Validation and Critique.
        </p>

        {/* QUERY */}
        <div className="flex gap-4 mb-8">
          <input
            className="flex-1 border border-gray-300 rounded-lg p-4 bg-white"
            value={query}
            onChange={(e) =>
              setQuery(e.target.value)
            }
            placeholder="Ask a scientific research question..."
          />

          <button
            onClick={handleSearch}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg"
          >
            {loading
              ? "Researching..."
              : "Research"}
          </button>
        </div>

        {/* ANALYSIS DASHBOARD */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          <VerdictCard
            verdict={
              data.hypothesis_validation
                .verdict
            }
            confidence={
              data.hypothesis_validation
                .confidence
            }
            reasoning={
              data.hypothesis_validation
                .reasoning
            }
          />

          <ConsensusPanel
            agreements={
              data.conflicts.agreements
            }
          />

          <ConflictPanel
            conflicts={
              data.conflicts.conflicts
            }
          />

          <OpenQuestionsPanel
            questions={
              data.conflicts.open_questions
            }
          />

        </div>

        <ClaimsPanel
          claims={data.claims}
        />

        {/* MAIN GRID */}
        <div className="grid grid-cols-12 gap-6">

          {/* TRACE */}
          <div className="col-span-3 bg-white rounded-xl p-4 shadow">
            <h2 className="text-xl font-semibold mb-4">
              Agent Trace
            </h2>

            <div className="space-y-4">
              {trace.map((t, index) => (
                <div
                  key={index}
                  className="border-l-4 border-blue-500 pl-3"
                >
                  <div className="font-semibold capitalize text-blue-700">
                    {t.agent}
                  </div>

                  <div className="text-sm text-gray-700 whitespace-pre-wrap">
                    {typeof t.content === "string"
                      ? t.content
                      : JSON.stringify(t.content, null, 2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* REPORT */}

          <div className="col-span-6 bg-white rounded-xl p-6 shadow">

            <h2 className="text-xl font-semibold mb-4">
              Research Report
            </h2>

            <div className="prose max-w-none">

              {answer ? (
                <ReactMarkdown>
                  {answer}
                </ReactMarkdown>
              ) : (
                <div className="text-gray-500">
                  Waiting for report...
                </div>
              )}

            </div>

          </div>

          {/* SOURCES */}
          <div className="col-span-3 bg-white rounded-xl p-4 shadow">
            <h2 className="text-xl font-semibold mb-4">
              Sources
            </h2>

            <div className="space-y-4">
              {sources.map((source, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-3"
                  >
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      {source.title}
                    </a>

                    <p className="text-sm text-gray-600 mt-2">
                      {source.content}
                    </p>
                  </div>
              ))}
            </div>
          </div>
        </div>

        {/* CRITIC */}
        <div className="mt-6 bg-white rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">
            Critic Evaluation
          </h2>

          <div className="whitespace-pre-wrap text-gray-700">
            {critic ||
              "No evaluation available"}
          </div>
        </div>

      </div>
    </main>
  );
}