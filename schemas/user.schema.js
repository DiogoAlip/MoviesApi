import z from "zod";

const userSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters long")
    .max(50, "Username cannot be more than 50 characters long"),
  email: z.email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(100, "Password cannot be more than 100 characters long"),
});

const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export function validateUser(user) {
  return userSchema.safeParse(user);
}

export function validatePartialUser(user) {
  return userSchema.partial().safeParse(user);
}

export function validateLogin(credentials) {
  return loginSchema.safeParse(credentials);
}
