import express from "express";
import { cors } from "./middleware/cors.middleware.js";
import { createGenresRouter } from "./routes/genres.routes.js";
import { createMovieRouter } from "./routes/movie.routes.js";
import { createWatchlistRouter } from "./routes/watchlist.routes.js";
import { createReviewsRouter } from "./routes/reviews.routes.js";
import { createAuthRouter } from "./routes/auth.routes.js";
import { createPersonalRouter } from "./routes/personal.routes.js";

export const createApp = ({
  moviesModel,
  genresModel,
  watchlistModel,
  reviewsModel,
  usersModel,
  personalModel,
}) => {
  const PORT = process.env.API_PORT;

  const app = express();

  app.disable("x-powered-by");

  app.use(cors);
  app.use(express.json());

  const moviesRouter = createMovieRouter({ moviesModel });
  const watchlistRouter = createWatchlistRouter({ watchlistModel });
  const reviewsRouter = createReviewsRouter({ reviewsModel });
  const genresRouter = createGenresRouter({ genresModel });
  const authRouter = createAuthRouter({ usersModel });
  const personalRouter = createPersonalRouter({ personalModel });

  app.use("/movies", moviesRouter);
  app.use("/genres", genresRouter);
  app.use("/watchlist", watchlistRouter);
  app.use("/reviews", reviewsRouter);
  app.use("/auth", authRouter);
  app.use("/personal", personalRouter);

  app.listen(PORT, (error) => {
    if (error) return console.error(error);
    console.log(`Server is running on port: http://localhost:${PORT}`);
  });
};
