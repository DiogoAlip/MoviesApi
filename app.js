import express from "express";
import { middleare } from "./middleware/middleware.js";
import { createGenresRouter } from "./routes/genres.routes.js";
import { createMovieRouter } from "./routes/movie.routes.js";
import { createSeedRouter } from "./routes/seed.routes.js";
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
  const PORT = process.env.PORT || 1313;

  const jsonParser = express.json();

  const app = express();

  app.disable("x-powered-by");

  app.use(middleare);

  const moviesRouter = createMovieRouter({ moviesModel });
  const seedRouter = createSeedRouter();
  const watchlistRouter = createWatchlistRouter({ watchlistModel });
  const reviewsRouter = createReviewsRouter({ reviewsModel });
  const genresRouter = createGenresRouter({ genresModel });
  const authRouter = createAuthRouter({ usersModel });
  const personalRouter = createPersonalRouter({ personalModel });

  app.use("/movies", jsonParser, moviesRouter);

  app.use("/genres", jsonParser, genresRouter);

  app.use("/watchlist", jsonParser, watchlistRouter);

  app.use("/reviews", jsonParser, reviewsRouter);

  app.use("/auth", jsonParser, authRouter);

  app.use("/personal", jsonParser, personalRouter);

  app.use("/seed", seedRouter);

  app.listen(PORT, (error) => {
    if (error) return console.error(error);
    console.log(`Server is running on port: http://localhost:${PORT}`);
  });
};
