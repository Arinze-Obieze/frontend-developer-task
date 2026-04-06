type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="panel rounded-[1.75rem] p-8 text-center sm:p-10">
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4">
        <div className="rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-sm font-medium text-sky-900">
          Empty state
        </div>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
          {title}
        </h2>
        <p className="text-base leading-7 text-slate-600">{description}</p>
      </div>
    </div>
  );
}
