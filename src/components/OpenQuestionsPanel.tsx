type OpenQuestion = {
  paper?: string;
  question?: string;
};

type Props = {
  questions?: OpenQuestion[] | string[] | null;
};

function normalizeQuestions(
  questions: OpenQuestion[] | string[] | null | undefined
): { paper: string; question: string }[] {
  if (!Array.isArray(questions)) return [];

  return questions
    .map((item) => {
      if (typeof item === "string") {
        return { paper: "General", question: item };
      }

      const paper =
        typeof item?.paper === "string" && item.paper.trim()
          ? item.paper
          : "Untitled";
      const question =
        typeof item?.question === "string" && item.question.trim()
          ? item.question
          : "";

      if (!question) return null;
      return { paper, question };
    })
    .filter(
      (item): item is { paper: string; question: string } => item !== null
    );
}

export default function OpenQuestionsPanel({ questions }: Props) {
  const safeQuestions = normalizeQuestions(questions);

  return (
    <div className="border border-amber-200 rounded-xl p-5 bg-white h-full">
      <div className="flex items-center justify-between mb-5 gap-2">
        <h2 className="text-lg font-semibold text-slate-900">Open Questions</h2>
        {safeQuestions.length > 0 && (
          <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-900 rounded-md">
            {safeQuestions.length}
          </span>
        )}
      </div>

      {safeQuestions.length === 0 ? (
        <p className="text-slate-500 text-sm py-4">No open questions found.</p>
      ) : (
        safeQuestions.map((item, idx) => (
          <div
            key={idx}
            className="border border-amber-100 rounded-lg p-4 mb-3 last:mb-0 bg-amber-50/40"
          >
            <h3 className="font-medium text-amber-950 text-sm mb-1.5">
              {item.paper}
            </h3>
            <p className="text-slate-700 text-sm leading-relaxed">
              {item.question}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
