type OpenQuestion = {
  topic?: string;
  questions?: string[];
};

type Props = {
  questions: OpenQuestion[];
};

export default function OpenQuestionsPanel({
  questions,
}: Props) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow">
      <h2 className="text-xl font-bold mb-4">
        Open Questions
      </h2>

      {questions.length === 0 ? (
        <p className="text-gray-500">
          No open questions found.
        </p>
      ) : (
        questions.map((section, idx) => (
          <div
            key={idx}
            className="border rounded-lg p-4 mb-4"
          >
            <h3 className="font-semibold text-blue-700">
              {section.topic || "Unknown Topic"}
            </h3>

            <ul className="list-disc ml-5 mt-2">
              {(section.questions || []).map(
                (q, i) => (
                  <li key={i}>{q}</li>
                )
              )}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}