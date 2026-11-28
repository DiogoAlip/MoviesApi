import z from "zod";

const reviewSchema = z.object({
  movie_id: z.number().int().positive("movie_id must be a positive integer"),
  user_id: z.uuid("user_id must be a valid UUID"),
  review: z
    .string()
    .min(10, "Review must be at least 10 characters long")
    .max(1000, "Review cannot be more than 1000 characters long"),
  rating: z
    .number()
    .min(0, "Rating must be at least 0")
    .max(10, "Rating cannot be more than 10"),
});

export function validateReview(review) {
  return reviewSchema.safeParse(review);
}

export function validatePartialReview(review) {
  return reviewSchema.partial().safeParse(review);
}
