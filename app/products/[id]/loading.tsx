export default function ProductDetailsLoading() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
      <div className="h-5 w-48 animate-pulse rounded-full bg-slate-200" />
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="panel aspect-[4/3] animate-pulse rounded-[2rem] bg-slate-200/80" />
        <div className="panel flex flex-col gap-5 rounded-[2rem] p-6">
          <div className="h-5 w-32 animate-pulse rounded-full bg-slate-100" />
          <div className="h-12 w-4/5 animate-pulse rounded-2xl bg-slate-200" />
          <div className="space-y-3">
            <div className="h-4 rounded-full bg-slate-100" />
            <div className="h-4 rounded-full bg-slate-100" />
            <div className="h-4 w-5/6 rounded-full bg-slate-100" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-20 rounded-2xl bg-slate-100" />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
