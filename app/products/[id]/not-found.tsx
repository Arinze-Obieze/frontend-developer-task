import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-1 items-center px-5 py-12 sm:px-8">
      <section className="panel w-full rounded-[2rem] p-8 text-center sm:p-10">
        <div className="mx-auto max-w-xl space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-800">
            Product not found
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">
            That product could not be located
          </h1>
          <p className="text-base leading-7 text-slate-600">
            The product may have been removed from the public API, or the link may
            be incorrect.
          </p>
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-slate-950 px-6 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Back to catalog
          </Link>
        </div>
      </section>
    </main>
  );
}
