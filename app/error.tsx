"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-1 items-center px-5 py-12 sm:px-8">
      <section className="panel w-full rounded-[2rem] p-8 text-center sm:p-10">
        <div className="mx-auto max-w-xl space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">
            Something went wrong
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">
            We could not load the content explorer right now
          </h1>
          <p className="text-base leading-7 text-slate-600">
            Please try again. If the issue keeps happening, check the API response
            and deployment logs. Error message: {error.message}
          </p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-12 items-center justify-center rounded-full bg-slate-950 px-6 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Try again
          </button>
        </div>
      </section>
    </main>
  );
}
