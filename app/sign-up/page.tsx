"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const inputClass =
  "rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 outline-none focus:border-emerald-400";

export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const { error } = await authClient.signUp.email({
      name: form.get("name") as string,
      email: form.get("email") as string,
      password: form.get("password") as string,
    });
    setPending(false);
    if (error) {
      setError(error.message ?? "Sign up failed");
      return;
    }
    router.push("/");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center p-8">
      <h1 className="text-3xl font-bold">Create account</h1>
      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3">
        <input name="name" placeholder="Name" required className={inputClass} />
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
          placeholder="Password (8+ characters)"
          required
          minLength={8}
          className={inputClass}
        />
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-full bg-emerald-400 px-5 py-2 font-medium text-zinc-950 hover:bg-emerald-300 transition disabled:opacity-50"
        >
          {pending ? "Creating..." : "Sign up"}
        </button>
        {error && <p className="text-red-400">{error}</p>}
      </form>
    </main>
  );
}
