type OpenQuestion = {
  paper: string;
  question: string;
};

type Props = {
  questions: OpenQuestion[];
};

export default function OpenQuestionsPanel({
  questions,
}: Props) {
  return (
    <div className="border-2 border-amber-200 rounded-lg p-6 bg-gradient-to-br from-white to-amber-50 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-amber-900 flex items-center gap-2">
          ❓ Open Questions
        </h2>
        {questions.length > 0 && (
          <span className="text-sm font-bold px-3 py-1 bg-amber-100 text-amber-800 rounded-full">
            {questions.length} question{questions.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {questions.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-400 text-lg">✓</div>
          <p className="text-gray-500 mt-2">No open questions found.</p>
        </div>
      ) : (
        questions.map((item, idx) => (
          <div
            key={idx}
            className="border border-amber-300 rounded-lg p-5 mb-4 bg-white hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl text-amber-600 flex-shrink-0">🤔</span>
              <div className="flex-1">
                <h3 className="font-bold text-amber-900 text-base mb-2">
                  {item.paper}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed italic">
                  "{item.question}"
                </p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}