"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "../../db";
import { users } from "../../db/schema";

export async function generateToken() {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in to generate an API token.");
  }

  const username = session.user.email;

  const token = randomUUID();

  await db.update(users).set({ token }).where(eq(users.username, username));

  revalidatePath("/me");
}
