import { ProductGridSkeleton } from "@/components/product-grid-skeleton";

export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
      <section className="rounded-[2rem] border border-white/60 bg-[linear-gradient(135deg,rgba(11,61,145,0.95),rgba(3,7,18,0.94))] p-8 text-white shadow-[0_32px_80px_-42px_rgba(3,7,18,0.75)]">
        <div className="animate-pulse space-y-4">
          <div className="h-4 w-32 rounded-full bg-white/20" />
          <div className="h-12 max-w-2xl rounded-full bg-white/20" />
          <div className="h-5 max-w-3xl rounded-full bg-white/15" />
        </div>
      </section>
      <section className="panel rounded-[1.75rem] p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-5 w-36 rounded-full bg-slate-200" />
          <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr_auto]">
            <div className="h-12 rounded-2xl bg-slate-100" />
            <div className="h-12 rounded-2xl bg-slate-100" />
            <div className="h-12 rounded-2xl bg-slate-100" />
          </div>
        </div>
      </section>
      <ProductGridSkeleton count={8} />
    </main>
  );
}
