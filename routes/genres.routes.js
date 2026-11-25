import { Router } from "express";
import { GenresController } from "../controllers/genres.controller.js";

export const createGenresRouter = ({ genresModel }) => {
  const genresRouter = Router();

  const genresController = new GenresController({
    genresModel,
  });

  genresRouter.get("/", genresController.getAllGenres);
  genresRouter.get("/:id", genresController.getGenreById);
  genresRouter.post("/", genresController.createGenre);
  genresRouter.patch("/:id", genresController.updateGenre);
  genresRouter.delete("/:id", genresController.deleteGenre);
  return genresRouter;
};
