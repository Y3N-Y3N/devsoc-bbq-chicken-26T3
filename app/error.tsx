"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <button className="rounded-md bg-black px-4 py-2 text-white" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
