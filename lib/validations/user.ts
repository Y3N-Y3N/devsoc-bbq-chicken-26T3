import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email(),
});

export type CreateUserSchema = z.infer<typeof createUserSchema>;
