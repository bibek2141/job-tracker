"use server";

import { sql } from "@/app/lib/db";
import { revalidatePath } from "next/cache";

export async function addApplication(
  prevState: { success: boolean; message: string },
  formData: FormData,
) {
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
    INSERT INTO applications (company, role, status, location, salary_min, salary_max)
    VALUES (${company}, ${role}, ${status}, ${location}, ${salaryMin}, ${salaryMax})
  `;
  revalidatePath("/");
  return { success: true, message: `${company} added.` };
}
export async function updateStatus(id: number, status: string) {
  await sql`UPDATE applications SET status = ${status} WHERE id = ${id}`;
  revalidatePath("/");
}

export async function deleteApplication(id: number) {
  await sql`DELETE FROM applications WHERE id = ${id}`;
  revalidatePath("/");
}
