"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="max-w-md text-center space-y-6">
        <h2 className="text-2xl font-bold">
          یه مشکلی پیش اومده
        </h2>

        <p className="opacity-80">
          {error.message || "خطای غیرمنتظره"}
        </p>

        <button
          onClick={reset}
          className="rounded-md bg-primary px-6 py-2 text-primary-foreground"
        >
          تلاش مجدد
        </button>
      </div>
    </main>
  );
}
