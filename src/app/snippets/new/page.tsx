import { db } from "@/src/db";
import { snippetsTable } from "@/src/db/schema";
import { redirect } from "next/navigation";
import { SubmitButton } from "@/src/components/submit-button";

export default function NewSnippetPage() {

    async function createSnippet(formData: FormData) {
        "use server";
        const title = formData.get("title") as string;
        const code = formData.get("code") as string;

        await db.insert(snippetsTable).values({
            title,
            code,
        });

        redirect("/");
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-zinc-950">
            <div className="w-full max-w-2xl bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-800 overflow-hidden">
                <div className="p-8 space-y-6">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight text-zinc-50">
                            Create Snippet
                        </h1>
                        <p className="text-zinc-400">
                            Share your code with the world. Give it a title and paste your snippet below.
                        </p>
                    </div>

                    <form action={createSnippet} className="space-y-6">
                        <div className="space-y-2">
                            <label
                                htmlFor="title"
                                className="text-sm font-medium text-zinc-300"
                            >
                                Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                id="title"
                                placeholder="My Awesome Snippet"
                                className="w-full px-4 py-3 rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 placeholder:text-zinc-400"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label
                                htmlFor="code"
                                className="text-sm font-medium text-zinc-300"
                            >
                                Code
                            </label>
                            <textarea
                                name="code"
                                id="code"
                                placeholder="const hello = () => console.log('world');"
                                rows={8}
                                className="w-full px-4 py-3 rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-50 font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 placeholder:text-zinc-400 resize-none"
                                required
                            />
                        </div>

                        <SubmitButton label="Create Snippet" loadingLabel="Creating..." />
                    </form>
                </div>
            </div>
        </div>
    );
}