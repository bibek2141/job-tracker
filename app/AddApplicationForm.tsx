"use client";

import { useActionState } from "react";
import { addApplication } from "./actions";

const inputClass =
  "rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 outline-none focus:border-emerald-400";

export default function AddApplicationForm() {
  const [state, formAction, pending] = useActionState(addApplication, {
    success: false,
    message: "",
  });

  return (
    <form
      action={formAction}
      className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2"
    >
      <input
        name="company"
        placeholder="Company"
        required
        className={inputClass}
      />
      <input name="role" placeholder="Role" required className={inputClass} />
      <select name="status" className={inputClass} defaultValue="applied">
        <option value="applied">Applied</option>
        <option value="screening">Screening</option>
        <option value="interview">Interview</option>
        <option value="offer">Offer</option>
        <option value="rejected">Rejected</option>
      </select>
      <input name="location" placeholder="Location" className={inputClass} />
      <input
        name="salaryMin"
        type="number"
        placeholder="Salary min (e.g. 140000)"
        className={inputClass}
      />
      <input
        name="salaryMax"
        type="number"
        placeholder="Salary max (e.g. 155000)"
        className={inputClass}
      />
      <button
        type="submit"
        disabled={pending}
        className="cursor-pointer rounded-full bg-emerald-400 px-5 py-2 font-medium text-zinc-950 hover:bg-emerald-300 transition disabled:opacity-50 sm:col-span-2"
      >
        {pending ? "Adding..." : "Add application"}
      </button>
      {state.message && (
        <p
          className={
            state.success
              ? "text-emerald-400 sm:col-span-2"
              : "text-red-400 sm:col-span-2"
          }
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
