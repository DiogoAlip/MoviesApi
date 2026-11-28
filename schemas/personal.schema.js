import z from "zod";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

const personalSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters long")
    .max(255, "Name cannot be more than 255 characters long"),
  country: z
    .string()
    .min(2, "Country must be at least 2 characters long")
    .max(255, "Country cannot be more than 255 characters long"),
  birthdate: z
    .string()
    .regex(dateRegex, "Birthdate must be in YYYY-MM-DD format"),
  deathdate: z
    .string()
    .regex(dateRegex, "Deathdate must be in YYYY-MM-DD format")
    .nullable()
    .optional(),
  biography: z
    .string()
    .max(2000, "Biography cannot be more than 2000 characters long")
    .nullable()
    .optional(),
  photo: z.url("Photo must be a valid URL").nullable().optional(),
});

export function validatePersonal(person) {
  return personalSchema.safeParse(person);
}

export function validatePartialPersonal(person) {
  return personalSchema.partial().safeParse(person);
}
