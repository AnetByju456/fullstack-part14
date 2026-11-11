
"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../../db";
import { users } from "../../db/schema";

type RegisterState = {
  errors: {
    username?: string;
    name?: string;
    password?: string;
    passwordConfirm?: string;
  };
  values?: {
    username: string;
    name: string;
  };
};

export const registerUser = async (
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> => {
  const usernameValue = formData.get("username");
  const nameValue = formData.get("name");
  const passwordValue = formData.get("password");
  const passwordConfirmValue = formData.get("passwordConfirm");

  const username =
    typeof usernameValue === "string" ? usernameValue.trim() : "";
  const name = typeof nameValue === "string" ? nameValue.trim() : "";
  const password =
    typeof passwordValue === "string" ? passwordValue : "";
  const passwordConfirm =
    typeof passwordConfirmValue === "string"
      ? passwordConfirmValue
      : "";

  const errors: RegisterState["errors"] = {};

  if (!username) {
    errors.username = "Username is required.";
  } else if (username.length < 4) {
    errors.username = "Username must be at least 4 characters long.";
  }

  if (!name) {
    errors.name = "Name is required.";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 4) {
    errors.password = "Password must be at least 4 characters long.";
  }

  if (!passwordConfirm) {
    errors.passwordConfirm = "Please confirm your password.";
  } else if (password !== passwordConfirm) {
    errors.passwordConfirm = "Passwords do not match.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      values: { username, name },
    };
  }

  const existingUser = await db.query.users.findFirst({
    where: eq(users.username, username),
  });

  if (existingUser) {
    return {
      errors: {
        username: "This username is already taken. Please choose another.",
      },
      values: { username, name },
    };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await db.insert(users).values({
    username,
    name,
    passwordHash,
  });

  redirect("/login");
};
