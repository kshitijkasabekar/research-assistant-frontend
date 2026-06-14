type OpenQuestion = {
  topic: string;
  questions: string[];
};

type Props = {
  questions: OpenQuestion[];
};

export default function OpenQuestionsPanel({
  questions,
}: Props) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow">
      <h2 className="text-xl font-bold">
        Open Questions
      </h2>

      <ul className="mt-3 list-disc pl-5">
        {questions.map((q, i) => (
          <li key={i}>
            <strong>{q.topic}</strong>
            <ul className="list-circle pl-5">
              {q.questions.map((question, j) => (
                <li key={j}>{question}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}