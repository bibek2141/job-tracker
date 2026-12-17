"use client";

import { useState, useTransition } from "react";
import { updateStatus, deleteApplication } from "./actions";

export default function ApplicationControls({
  id,
  status,
  company,
}: {
  id: number;
  status: string;
  company: string;
}) {
  const [showModal, setShowModal] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-2">
      <select
        value={status}
        onChange={(e) => updateStatus(id, e.target.value)}
        className="rounded-lg border border-zinc-800 bg-zinc-900 px-2 py-1 text-sm capitalize outline-none"
      >
        <option value="applied">Applied</option>
        <option value="screening">Screening</option>
        <option value="interview">Interview</option>
        <option value="offer">Offer</option>
        <option value="rejected">Rejected</option>
      </select>
      <button
        onClick={() => setShowModal(true)}
        className="cursor-pointer rounded-lg border border-zinc-800 px-2 py-1 text-sm text-red-400 hover:border-red-400"
      >
        Delete
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-950 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold">Delete application?</h3>
            <p className="mt-2 text-sm text-zinc-400">
              This permanently removes your {company} application. This cannot
              be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="cursor-pointer rounded-full border border-zinc-700 px-4 py-2 text-sm hover:border-zinc-400"
              >
                Cancel
              </button>
              <button
                disabled={pending}
                onClick={() =>
                  startTransition(async () => {
                    await deleteApplication(id);
                    setShowModal(false);
                  })
                }
                className=" cursor-pointer rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-400 disabled:opacity-50"
              >
                {pending ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
