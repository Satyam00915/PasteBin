import { auth } from "@/lib/auth";
import { db } from "@/prisma/db";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const PATCH = async (
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) => {
  try {
    const { slug } = await params;
    const { content } = await req.json();
    if (!slug || !content) {
      return NextResponse.json(
        {
          message: "Incorrect Fields. Try again",
          success: false,
        },
        {
          status: 400,
        },
      );
    }

    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json(
        {
          message: "Unauthorized User",
          success: false,
        },
        {
          status: 401,
        },
      );
    }

    const snippet = await db.orm.public.Snippet.where({ url: slug }).first();
    if (!snippet) {
      return NextResponse.json(
        {
          message: "Snippet not found",
          success: false,
        },
        {
          status: 404,
        },
      );
    }

    if (snippet.userId !== session.user.id) {
      return NextResponse.json(
        {
          message: "Unauthorized User",
          success: false,
        },
        {
          status: 403,
        },
      );
    }

    await db.orm.public.Snippet.where({ url: slug }).update({
      content,
    });

    return NextResponse.json(
      {
        message: "Snippet Updated",
        success: true,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "Some Internal Error occurred",
        success: false,
        error,
      },
      {
        status: 500,
      },
    );
  }
};

export const DELETE = async (
  _: NextRequest,
  {
    params,
  }: {
    params: Promise<{ slug: string }>;
  },
) => {
  const { slug } = await params;
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json(
        {
          message: "Unauthorized User",
          success: false,
        },
        {
          status: 401,
        },
      );
    }

    const snippet = await db.orm.public.Snippet.where({ url: slug }).first();
    if (!snippet) {
      return NextResponse.json(
        {
          message: "Snippet not found",
          success: false,
        },
        {
          status: 404,
        },
      );
    }

    if (snippet.userId !== session?.user.id) {
      return NextResponse.json(
        {
          message: "Unauthorized",
          success: false,
        },
        {
          status: 403,
        },
      );
    }

    await db.orm.public.Snippet.where({ url: slug }).delete();

    return NextResponse.json(
      {
        message: "Deleted Snippet",
        success: true,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "Some Internal Error occurred",
        success: false,
        error,
      },
      {
        status: 500,
      },
    );
  }
};
