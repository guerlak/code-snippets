import { db } from "@/src/db";
import { snippetsTable } from "@/src/db/schema";
import Link from "next/link";
import { Plus, ExternalLink } from "lucide-react";

export default async function Home() {
  const snippets = await db.select().from(snippetsTable);

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 min-h-screen">
      <header className="flex justify-between items-center mb-12">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-br from-white via-white to-zinc-500">
          Code Snippets
        </h1>
        <Link
          href="/snippets/new"
          className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl text-white transition-all hover:scale-110 active:scale-95 shadow-lg shadow-blue-500/20 font-bold flex items-center gap-2"
          title="Create New Snippet"
        >
          <Plus size={20} strokeWidth={2.5} />
          CREATE A SNIPPET
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {snippets.map((snippet) => (
          <div
            key={snippet.id}
            className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/8 hover:border-white/20 backdrop-blur-xl flex flex-col gap-4 shadow-2xl"
          >
            {/* Top highlight line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />

            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white tracking-tight leading-tight">
                {snippet.title}
              </h2>
              <Link
                href={`/snippets/edit/${snippet.id}`}
                className="w-10 h-10 rounded-full bg-blue-600/90 hover:bg-blue-500 flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 shadow-md shadow-blue-500/20 cursor-pointer"
                title="Edit snippet"
              >
                <ExternalLink size={18} strokeWidth={2.5} />
              </Link>
            </div>

            <div className="bg-black/40 rounded-xl p-4 border border-white/5 overflow-hidden">
              <code className="text-sm font-mono text-zinc-300 block overflow-hidden text-ellipsis whitespace-nowrap">
                {snippet.code}
              </code>
            </div>
          </div>
        ))}

        {snippets.length === 0 && (
          <div className="md:col-span-2 lg:col-span-3 bg-white/5 border border-white/10 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center gap-6 opacity-50 min-h-[300px]">
            <p className="text-xl text-zinc-400 font-medium">No snippets found yet.</p>
            <Link
              href="/snippets/new"
              className="w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 shadow-xl shadow-blue-500/25 cursor-pointer"
            >
              <Plus size={32} strokeWidth={2.5} />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
