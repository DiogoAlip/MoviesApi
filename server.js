import { createApp } from "./app.js";
import { MoviesModel } from "./models/movies.model.js";
import { GenresModel } from "./models/genres.model.js";

createApp({ moviesModel: MoviesModel, genresModel: GenresModel });
