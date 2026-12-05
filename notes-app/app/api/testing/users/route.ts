import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "../../../../db";
import { users } from "../../../../db/schema";

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    );
  }

  try {
    const body = await request.json();

    const { username, name, password } = body;

    if (
      typeof username !== "string" ||
      typeof name !== "string" ||
      typeof password !== "string" ||
      !username.trim() ||
      !name.trim() ||
      !password
    ) {
      return NextResponse.json(
        { error: "Username, name, and password are required" },
        { status: 400 },
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const [newUser] = await db
      .insert(users)
      .values({
        username: username.trim(),
        name: name.trim(),
        passwordHash,
      })
      .returning({
        id: users.id,
        username: users.username,
        name: users.name,
      });

    return NextResponse.json(newUser, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not create user. Check the request body and username." },
      { status: 400 },
    );
  }
}
