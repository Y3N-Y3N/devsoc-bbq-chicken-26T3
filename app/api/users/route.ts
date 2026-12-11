import { NextResponse } from "next/server";
import { listUsers, createUser } from "@/services/user.service";
import { createUserSchema } from "@/lib/validations/user";

export async function GET() {
  const users = await listUsers();
  return NextResponse.json({ users });
}

export async function POST(request: Request) {
  const body: unknown = await request.json();
  const parsed = createUserSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const user = await createUser(parsed.data);
  return NextResponse.json({ user }, { status: 201 });
}
