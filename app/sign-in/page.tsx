"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const inputClass =
  "rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 outline-none focus:border-emerald-400";

export default function SignInPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const { error } = await authClient.signIn.email({
      email: form.get("email") as string,
      password: form.get("password") as string,
    });
    setPending(false);
    if (error) {
      setError(error.message ?? "Sign in failed");
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center p-8">
      <h1 className="text-3xl font-bold">Welcome back</h1>
      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3">
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className={inputClass}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className={inputClass}
        />
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-full bg-emerald-400 px-5 py-2 font-medium text-zinc-950 hover:bg-emerald-300 transition disabled:opacity-50"
        >
          {pending ? "Signing in..." : "Sign in"}
        </button>
        {error && <p className="text-red-400">{error}</p>}
      </form>
      <p className="mt-6 text-sm text-zinc-400">
        No account?{" "}
        <Link href="/sign-up" className="text-emerald-400 hover:underline">
          Sign up
        </Link>
      </p>
      <p className="mt-4 rounded-lg border border-zinc-800 p-3 text-sm text-zinc-400">
  Demo account: demo@bibekadhikari.dev / 12345678
</p>
    </main>
  );
}
