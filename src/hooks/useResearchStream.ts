"use client";

import { useCallback, useRef, useState } from "react";
import {
  applyResearchEvent,
  createInitialResearchState,
  streamResearch,
} from "../services/researchStream";
import type { ResearchEvent, ResearchState } from "../types/research";

export function useResearchStream() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [state, setState] = useState<ResearchState>(createInitialResearchState);
  const abortRef = useRef<AbortController | null>(null);

  const handleEvent = useCallback((event: ResearchEvent) => {
    setState((prev) => applyResearchEvent(prev, event));

    if (event.type === "done") {
      setLoading(false);
    }
  }, []);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  }, []);

  const start = useCallback(
    async (query: string) => {
      const trimmed = query.trim();
      if (!trimmed) {
        setError("Please enter a research question");
        return false;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setError("");
      setLoading(true);
      setHasStarted(true);
      setState(createInitialResearchState());

      await streamResearch({
        query: trimmed,
        signal: controller.signal,
        onEvent: handleEvent,
        onError: (message) => {
          setError(message);
          setLoading(false);
        },
        onComplete: () => {
          if (abortRef.current === controller) {
            abortRef.current = null;
          }
          setLoading(false);
        },
      });

      return true;
    },
    [handleEvent]
  );

  return {
    loading,
    error,
    hasStarted,
    state,
    setError,
    start,
    stop,
  };
}
