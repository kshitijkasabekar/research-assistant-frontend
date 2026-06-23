/**
 * Skeleton Loader component for loading states
 */
type Props = {
  className?: string;
  height?: string;
};

export default function Skeleton({ className = "", height = "h-4" }: Props) {
  return (
    <div
      className={`${height} ${className} bg-gray-200 rounded animate-pulse`}
    />
  );
}

/**
 * SkeletonCard for loading entire card sections
 */
type CardProps = {
  lines?: number;
};

export function SkeletonCard({ lines = 4 }: CardProps) {
  return (
    <div className="border rounded-lg p-6 bg-white shadow">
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
