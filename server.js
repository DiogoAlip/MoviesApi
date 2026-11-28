import { createApp } from "./app.js";
import { MoviesModel } from "./models/movies.model.js";
import { GenresModel } from "./models/genres.model.js";
import { WatchlistModel } from "./models/watchlist.model.js";
import { ReviewsModel } from "./models/reviews.model.js";
import { UsersModel } from "./models/users.model.js";
import { PersonalModel } from "./models/personal.model.js";

createApp({
  moviesModel: MoviesModel,
  genresModel: GenresModel,
  watchlistModel: WatchlistModel,
  reviewsModel: ReviewsModel,
  usersModel: UsersModel,
  personalModel: PersonalModel,
});
