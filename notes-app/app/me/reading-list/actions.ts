
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "../../services/session";
import {
  updateReadingStatus,
  deleteReadingListEntry,
} from "../../services/readingList";

async function getEntryId(formData: FormData) {
  const value = formData.get("id");

  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    throw new Error("Invalid reading list entry.");
  }

  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error("Invalid reading list entry.");
  }

  return id;
}

async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function markAsRead(formData: FormData) {
  const user = await requireUser();
  const id = await getEntryId(formData);

  await updateReadingStatus(user.id, id, true);

  revalidatePath("/me");
  revalidatePath("/me/reading-list");
}

export async function markAsUnread(formData: FormData) {
  const user = await requireUser();
  const id = await getEntryId(formData);

  await updateReadingStatus(user.id, id, false);

  revalidatePath("/me");
  revalidatePath("/me/reading-list");
}

export async function removeFromReadingList(formData: FormData) {
  const user = await requireUser();
  const id = await getEntryId(formData);

  await deleteReadingListEntry(user.id, id);

  revalidatePath("/me");
  revalidatePath("/me/reading-list");
}
