import { Suspense } from "react";
import {sql} from "@/lib/db";
import AddApplicationForm from "./AddApplicationForm";
import ApplicationControls from "./ApplicationControls";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import SignOutButton from "./SignOutButton";



type Application = {
  id: number;
  company: string;
  role: string;
  status: string;
  salary_min: number | null;
  salary_max: number | null;
  location: string | null;
  applied_at: string;
};

async function Applications() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");
  const userId = session.user.id;
  const applications = (await sql`
  SELECT * FROM applications WHERE user_id = ${userId}
  ORDER BY applied_at DESC, id DESC
`) as Application[];

  const counts = applications.reduce<Record<string, number>>((acc, app) => {
    acc[app.status] = (acc[app.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {["applied", "screening", "interview", "offer", "rejected"].map(
          (status) => (
            <div
              key={status}
              className="rounded-xl border border-zinc-800 p-4 text-center"
            >
              <p className="text-3xl font-bold">{counts[status] ?? 0}</p>
              <p className="mt-1 text-sm capitalize text-zinc-400">{status}</p>
            </div>
          ),
        )}
      </div>

      <div className="mt-8 flex flex-col gap-3">
        {applications.map((app) => (
          <div
            key={app.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 p-4"
          >
            <div>
              <p className="font-semibold">
                {app.company} — {app.role}
              </p>
              <p className="text-sm text-zinc-400">
                {app.location ?? "—"}
                {app.salary_min &&
                  ` · $${(app.salary_min / 1000).toFixed(0)}K–$${(
                    (app.salary_max ?? app.salary_min) / 1000
                  ).toFixed(0)}K`}
                {` · ${new Date(app.applied_at).toLocaleDateString()}`}
              </p>
            </div>
            <ApplicationControls
              id={app.id}
              status={app.status}
              company={app.company}
            />
          </div>
        ))}
      </div>
    </>
  );
}

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold">Job Tracker</h1>
        <SignOutButton />
      </div>
      <p className="mt-2 text-zinc-400">
        Every application, status, and salary range in one place.
      </p>
      <AddApplicationForm />
      <Suspense fallback={<p className="mt-8 text-zinc-400">Loading…</p>}>
        <Applications />
      </Suspense>
    </main>
  );
}
