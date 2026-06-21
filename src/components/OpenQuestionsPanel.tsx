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
    <div className="border rounded-lg p-4 bg-white shadow">
      <h2 className="text-xl font-bold mb-4">
        Open Questions
      </h2>

      {questions.length === 0 ? (
        <p className="text-gray-500">
          No open questions found.
        </p>
      ) : (
        questions.map((item, idx) => (
          <div
            key={idx}
            className="border rounded-lg p-4 mb-4"
          >
            <h3 className="font-semibold text-blue-700 mb-2">
              {item.paper}
            </h3>

            <p className="text-gray-700">
              {item.question}
            </p>
          </div>
        ))
      )}
    </div>
  );
}