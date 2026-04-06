type ProductGridSkeletonProps = {
  count?: number;
  className?: string;
};

export function ProductGridSkeleton({
  count = 8,
  className = "",
}: ProductGridSkeletonProps) {
  return (
    <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="panel overflow-hidden rounded-[1.75rem] animate-pulse"
        >
          <div className="aspect-[4/3] bg-slate-200/80" />
          <div className="space-y-4 p-5">
            <div className="h-6 w-3/4 rounded-full bg-slate-200/80" />
            <div className="space-y-2">
              <div className="h-4 rounded-full bg-slate-100" />
              <div className="h-4 w-5/6 rounded-full bg-slate-100" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((__, metaIndex) => (
                <div key={metaIndex} className="h-18 rounded-2xl bg-slate-100 p-3" />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
