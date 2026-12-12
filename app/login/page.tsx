import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import GoogleButton from "@/components/GoogleButton";
import { auth } from "@/lib/auth";

const Login = async () => {

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) {
    redirect("/");
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-10">
      <div className="mb-6 flex justify-center">
        <BrandLogo />
      </div>

      <section className="overflow-hidden rounded-xl border border-zinc-800 bg-[#161618] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]">
        <div className="flex items-center gap-1.5 border-b border-zinc-800/90 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="ml-2 font-mono text-xs text-zinc-500">auth.session</span>
        </div>

        <div className="p-6 sm:p-7">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            &#47;&#47; Authenticate
          </p>
          <h1 className="mt-2 text-xl font-semibold tracking-tight text-zinc-100">
            Sign in to paste.bin
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Save private snippets, edit your pastes anytime, and manage links from your dashboard.
          </p>

          <div className="mt-6">
            <GoogleButton />
          </div>

          <div className="mt-6 border-t border-zinc-800/80 pt-4 text-center">
            <Link
              href="/"
              className="font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-300"
            >
              &larr; Continue without signing in
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Login;
