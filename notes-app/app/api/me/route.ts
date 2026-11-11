import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "../../../db";
import { users } from "../../../db/schema";

export async function GET(request: Request) {
  // Read the Authorization header
  const authorization = request.headers.get("authorization");

  // Check whether the Bearer token is provided
  if (!authorization?.startsWith("Bearer ")) {
    return NextResponse.json(
      { error: "Invalid or missing token" },
      { status: 401 },
    );
  }

  // Extract the token
  const token = authorization.slice(7).trim();

  if (!token) {
    return NextResponse.json(
      { error: "Invalid or missing token" },
      { status: 401 },
    );
  }

  // Find the user associated with this token
  const user = await db.query.users.findFirst({
    where: eq(users.token, token),
    columns: {
      id: true,
      username: true,
      name: true,
    },
  });

  // Reject invalid tokens
  if (!user) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  // Return the user's information
  return NextResponse.json(user);
}
