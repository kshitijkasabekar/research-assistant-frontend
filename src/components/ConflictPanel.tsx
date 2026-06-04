type Props = {
  conflicts: string[];
};

export default function ConflictPanel({
  conflicts,
}: Props) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow">
      <h2 className="text-xl font-bold">
        Conflicting Evidence
      </h2>

      <ul className="mt-3 list-disc pl-5">
        {conflicts.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </div>
  );
}