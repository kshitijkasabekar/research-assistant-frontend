/**
 * Stats card component for displaying key metrics
 */

type Props = {
  label: string;
  value: string | number;
  icon: string;
  color: "blue" | "green" | "red" | "amber" | "purple";
};

const colorMap = {
  blue: "bg-blue-100 text-blue-800",
  green: "bg-green-100 text-green-800",
  red: "bg-red-100 text-red-800",
  amber: "bg-amber-100 text-amber-800",
  purple: "bg-purple-100 text-purple-800",
};

export default function StatsCard({ label, value, icon, color }: Props) {
  return (
    <div className="bg-white rounded-lg p-5 border border-gray-200 hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <span className={`text-3xl p-2 rounded-lg ${colorMap[color]}`}>
          {icon}
        </span>
      </div>
    </div>
  );
}
