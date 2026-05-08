import Link from "next/link";

export default function SnippetNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-zinc-950">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-8xl font-black text-white/10 tracking-tighter absolute left-1/2 -translate-x-1/2 top-10 select-none">
            404
          </h1>
          <h2 className="text-4xl font-bold text-white tracking-tight relative z-10">
            Snippet Not Found
          </h2>
          <p className="text-zinc-400 text-lg">
            The code snippet you are looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20"
          >
            Back to Snippets
          </Link>
        </div>
      </div>
    </div>
  );
}
