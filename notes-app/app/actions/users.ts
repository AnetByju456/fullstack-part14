"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { db } from "../../db";
import { users } from "../../db/schema";

export const registerUser = async (formData: FormData) => {
  const username = formData.get("username");
  const name = formData.get("name");
  const password = formData.get("password");

  if (
    typeof username !== "string" ||
    typeof name !== "string" ||
    typeof password !== "string" ||
    !username.trim() ||
    !name.trim() ||
    !password
  ) {
    throw new Error("Username, name, and password are required.");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await db.insert(users).values({
    username: username.trim(),
    name: name.trim(),
    passwordHash,
  });

  redirect("/login");
};
