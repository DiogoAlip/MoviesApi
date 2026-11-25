import z from "zod";

const genreSchema = z.object({
  description: z
    .string()
    .min(10, "Genre description must be at least 10 characters long")
    .max(300, "Genre description cannot be more than 300 characters long"),
  name: z
    .string()
    .min(3, "Genre name must be at least 3 characters long")
    .max(50, "Genre name cannot be more than 50 characters long"),
});

export function validateGenre(genre) {
  return genreSchema.safeParse(genre);
}

export function validatePartialGenre(genre) {
  return genreSchema.partial().safeParse(genre);
}
