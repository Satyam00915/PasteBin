import { notFound } from "next/navigation";
import { connection } from "next/server";
import SnippetEditor from "@/components/SnippetEditor";
import { db } from "@/prisma/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const SnippetPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  await connection();

  let snippet;
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  try {
    snippet = await db.orm.public.Snippet.where({ url: slug }).first();
  } catch (error) {
    console.error(error);
    throw error;
  }
  if (!snippet) {
    notFound();
  }
  const isOwner = Boolean(
    session?.user.id && snippet.userId === session.user.id,
  );
  if (!snippet.isPublic && !isOwner) {
    notFound();
  }

  const createdAtLabel = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(snippet.createdAt));

  return (
    <main className="flex flex-1 flex-col">
      <SnippetEditor
        title={snippet.title}
        content={snippet.content}
        language={snippet.language}
        slug={snippet.url}
        createdAtLabel={createdAtLabel}
        isPublic={snippet.isPublic}
        readOnly={!isOwner}
      />
    </main>
  );
};

export default SnippetPage;
