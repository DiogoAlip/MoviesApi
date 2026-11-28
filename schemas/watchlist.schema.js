import z from "zod";

const watchlistSchema = z.object({
  user_id: z.uuid("user_id must be a valid UUID"),
  movie_id: z.number().int().positive("movie_id must be a positive integer"),
});

export function validateWatchlist(watchlist) {
  return watchlistSchema.safeParse(watchlist);
}

export function validatePartialWatchlist(watchlist) {
  return watchlistSchema.partial().safeParse(watchlist);
}
