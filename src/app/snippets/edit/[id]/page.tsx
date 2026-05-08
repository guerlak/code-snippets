import { db } from "@/src/db";
import { snippetsTable } from "@/src/db/schema";
import { notFound, redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { SubmitButton } from "@/src/components/submit-button";

export default async function EditSnippetPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const idInt = parseInt(id);

    if (isNaN(idInt)) {
        notFound();
    }

    const oldSnippet = await db.select().from(snippetsTable).where(eq(snippetsTable.id, idInt));

    if (!oldSnippet || oldSnippet.length === 0) {
        notFound();
    }
    const { title: initialTitle, code: initialCode } = oldSnippet[0];

    async function updateSnippet(formData: FormData) {
        "use server";
        const title = formData.get("title") as string;
        const code = formData.get("code") as string;

        await db.update(snippetsTable).set({
            title,
            code,
        }).where(eq(snippetsTable.id, idInt));


        redirect("/");
    }

    async function deleteSnippet() {
        "use server";
        await db.delete(snippetsTable).where(eq(snippetsTable.id, idInt));
        redirect("/");
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-zinc-950">
            <div className="w-full max-w-2xl bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-800 overflow-hidden">
                <div className="p-8 space-y-6">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight text-zinc-50">
                            Edit Snippet
                        </h1>
                        <p className="text-zinc-400">
                            Update your snippet with new code or title.
                        </p>
                    </div>

                    <form action={updateSnippet} className="space-y-6">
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
                                defaultValue={initialTitle}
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
                                defaultValue={initialCode}
                                placeholder="const hello = () => console.log('world');"
                                rows={10}
                                className="w-full px-4 py-3 rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-50 font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 placeholder:text-zinc-400 resize-none"
                                required
                            />
                        </div>

                        <SubmitButton label="Update Snippet" loadingLabel="Updating..." />
                    </form>
                    
                    <form action={deleteSnippet}>
                        <SubmitButton 
                            label="Delete" 
                            loadingLabel="Deleting..." 
                            className="bg-red-600 hover:bg-red-700 text-white shadow-red-500/20" 
                        />
                    </form>
                </div>
            </div>
        </div>
    );
}