import { auth } from "@/lib/auth";
import { db } from "@/prisma/db";
import { nanoid } from "nanoid";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  const { language, content, title, isPublic } = await req.json();

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user && !isPublic) {
    return NextResponse.json(
      {
        message: "Sign In to create Private Snippets",
        success: false,
      },
      {
        status: 401,
      },
    );
  }

  if (!title || !language || !content) {
    return NextResponse.json(
      {
        message: "Missing input fields",
        success: false,
      },
      {
        status: 400,
      },
    );
  }

  try {
    const url = nanoid(8);

    const snippet = await db.orm.public.Snippet.create({
      title,
      content,
      url,
      language,
      userId: session?.user.id || null,
      isPublic,
    });

    return NextResponse.json(
      {
        success: true,
        snippet,
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        message: "Server error",
        error,
        success: false,
      },
      {
        status: 500,
      },
    );
  }
};
