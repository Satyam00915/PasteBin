"use client";

import Link from "next/link";
import { useState } from "react";
import { signOut, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const AuthButton = () => {
  const { data: session, isPending } = useSession();
  const [signingOut, setSigningOut] = useState(false);
  const router = useRouter();

  if (isPending) {
    return (
      <div
        aria-hidden="true"
        className="h-8 w-24 animate-pulse rounded-md border border-zinc-800 bg-zinc-900/80"
      />
    );
  }

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  if (!session?.user) {
    return (
      <Link
        href="/login"
        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700/80 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
      >
        <span>Sign in</span>
      </Link>
    );
  }

  const initial = (
    session.user.name?.[0] ||
    session.user.email?.[0] ||
    "U"
  ).toUpperCase();

  return (
    <div className="flex items-center gap-2">
      <div className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-xs text-zinc-300">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 font-mono text-[11px] font-semibold text-emerald-400">
          {initial}
        </span>
        <span className="max-w-[130px] truncate font-medium text-zinc-200">
          {session.user.name || session.user.email}
        </span>
      </div>

      <button
        type="button"
        onClick={handleSignOut}
        disabled={signingOut}
        className="rounded-md border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-rose-500/40 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
      >
        {signingOut ? "..." : "Sign out"}
      </button>
    </div>
  );
};

export default AuthButton;
