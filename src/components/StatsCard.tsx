type Props = {
  label: string;
  value: string | number;
  color: "blue" | "green" | "red" | "amber";
};

const colorMap = {
  blue: "border-blue-200 bg-blue-50 text-blue-800",
  green: "border-green-200 bg-green-50 text-green-800",
  red: "border-red-200 bg-red-50 text-red-800",
  amber: "border-amber-200 bg-amber-50 text-amber-800",
};

export default function StatsCard({ label, value, color }: Props) {
  return (
    <div className="bg-white rounded-xl p-4 border border-slate-200">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">
        {label}
      </p>
      <p
        className={`inline-flex items-baseline text-2xl font-semibold tabular-nums px-2 py-0.5 rounded-md border ${colorMap[color]}`}
      >
        {value}
      </p>
    </div>
  );
}
