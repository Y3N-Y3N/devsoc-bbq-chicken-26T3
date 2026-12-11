import "server-only";
import type { CreateUserInput, User } from "@/types/user";

// Replace this in-memory example with database queries.
const users: User[] = [];

export async function listUsers(): Promise<User[]> {
  return users;
}

export async function getUserById(id: string): Promise<User | undefined> {
  return users.find((user) => user.id === id);
}

export async function createUser(input: CreateUserInput): Promise<User> {
  const user: User = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
  };

  users.push(user);
  return user;
}
