"use server";
import { sql } from "@/lib/db";
import { revalidatePath } from "next/cache"
import {auth} from "@/lib/auth";
import {headers} from "next/headers";

export async function addApplication(
  prevState: { success: boolean; message: string },
  formData: FormData,
) {
  const userId = await requireUserId();
  const company = formData.get("company") as string;
  const role = formData.get("role") as string;
  const status = formData.get("status") as string;
  const location = (formData.get("location") as string) || null;
  const salaryMin = formData.get("salaryMin")
    ? Number(formData.get("salaryMin"))
    : null;
  const salaryMax = formData.get("salaryMax")
    ? Number(formData.get("salaryMax"))
    : null;

  if (!company || !role) {
    return { success: false, message: "Company and role are required." };
  }

  await sql`
    INSERT INTO applications (company, role, status, location, salary_min, salary_max, user_id)
    VALUES (${company}, ${role}, ${status}, ${location}, ${salaryMin}, ${salaryMax}, ${userId})
  `;
  revalidatePath("/");
  return { success: true, message: `${company} added.` };
}
export async function updateStatus(id: number, status: string) {
  await sql`UPDATE applications SET status = ${status} WHERE id = ${id} AND user_id = ${await requireUserId()}`;
  revalidatePath("/");
}

export async function deleteApplication(id: number) {
  await sql`DELETE FROM applications WHERE id = ${id} AND user_id = ${await requireUserId()}`;
  revalidatePath("/");
}

async function requireUserId() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Not signed in");
  return session.user.id;
}
