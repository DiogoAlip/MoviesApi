import {
  validateGenre,
  validatePartialGenre,
} from "../schemas/genre.schema.js";

export class GenresController {
  constructor({ genresModel }) {
    this.genresModel = genresModel;
  }

  getAllGenres = async (req, res) => {
    const { name } = req.query;
    const genres = await this.genresModel.getAllGenres({ name });
    if (!genres)
      return res
        .status(404)
        .json({ success: false, message: "Genres not found" });
    res.status(201).json({
      success: true,
      message: "Genres retrieved successfully",
      data: genres,
    });
  };

  getGenreById = async (req, res) => {
    const { id } = req.params;
    const genre = await this.genresModel.getGenreById(id);
    if (!genre)
      return res
        .status(404)
        .json({ success: false, message: "Genre not found" });
    res.json({
      success: true,
      message: "Genre retrieved successfully",
      data: genre,
    });
  };

  createGenre = async (req, res) => {
    const { error } = validateGenre(req.body);
    if (error)
      return res.status(400).json({ success: false, message: error.message });

    const newGenre = await this.genresModel.createGenre(req.body);
    if (!newGenre)
      res
        .status(400)
        .json({ success: false, message: "Another Genre have the same name" });
    res.status(201).json({
      success: true,
      message: "Genre created successfully",
      data: newGenre,
    });
  };

  updateGenre = async (req, res) => {
    const { id } = req.params;

    const { error } = validatePartialGenre(req.body);
    if (error)
      return res.status(400).json({ success: false, message: error.message });

    const genreToUpdate = await this.genresModel.updateGenre(id, req.body);
    if (!genreToUpdate)
      return res
        .status(404)
        .json({ success: false, message: "Genre not found" });
    res.json({
      success: true,
      message: "Genre updated successfully",
      data: genreToUpdate,
    });
  };

  deleteGenre = async (req, res) => {
    const { id } = req.params;
    const genreToDelete = await this.genresModel.deleteGenre(id);
    if (!genreToDelete)
      return res
        .status(404)
        .json({ success: false, message: "Genre not found" });
    res.json({
      success: true,
      message: "Genre deleted successfully",
      data: genreToDelete,
    });
  };
}
