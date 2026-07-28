type Props = {
  className?: string;
  height?: string;
};

export default function Skeleton({ className = "", height = "h-4" }: Props) {
  return (
    <div
      className={`${height} ${className} bg-slate-200 rounded animate-pulse`}
    />
  );
}

type CardProps = {
  lines?: number;
};

export function SkeletonCard({ lines = 4 }: CardProps) {
  return (
    <div className="border border-slate-200 rounded-xl p-6 bg-white">
      <Skeleton className="w-1/3" height="h-6" />
      <div className="space-y-3 mt-4">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            key={i}
            height="h-4"
            className={i === lines - 1 ? "w-2/3" : "w-full"}
          />
        ))}
      </div>
    </div>
  );
}
