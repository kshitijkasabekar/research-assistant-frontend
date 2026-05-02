"use client";

import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState<string>("");
  const [response, setResponse] = useState<string>("");

  const handleSearch = async () => {
    setResponse("");

    const res = await fetch(`http://localhost:8000/research?query=${query}`);

    if (!res.body) return;

    const reader = res.body.getReader();
    const decoder = new TextDecoder("utf-8");

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split("\n");

      lines.forEach((line) => {
        if (line.startsWith("data: ")) {
          const text = line.replace("data: ", "");
          setResponse((prev) => prev + text);
        }
      });
    }
  };

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">Autonomous Research Agent</h1>

      <input
        className="border p-2 mt-4 w-full"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask a research question..."
      />

      <button
        onClick={handleSearch}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Search
      </button>

      <div className="mt-6 whitespace-pre-wrap border p-4 rounded bg-gray-50">
        {response.split("\n").map((line, i) => (
          <div key={i} className={line.startsWith("[") ? "font-semibold text-blue-600" : ""}>
            {line}
          </div>
        ))}
      </div>
    </main>
  );
}