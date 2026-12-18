"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function SignOutButton() {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        await authClient.signOut();
        router.push("/sign-in");
        router.refresh();
      }}
      className="cursor-pointer rounded-full border border-zinc-700 px-4 py-2 text-sm hover:border-zinc-400"
    >
      Sign out
    </button>
  );
}
