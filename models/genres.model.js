import { DbConection } from "../config/db.js";

const connection = await DbConection();

export class GenresModel {
  static async getAllGenres({ name } = {}) {
    const queryArray = ["SELECT * FROM genres"];
    const params = [];

    if (name) {
      queryArray.push(" WHERE name LIKE ?");
      params.push(`%${name}%`);
    }

    queryArray.push(" ORDER BY name ASC");

    const [result] = await connection.query(queryArray.join(" "), params);
    return result;
  }

  static async getGenreById(id) {
    const [result] = await connection.query(
      "SELECT id, name, description FROM genres WHERE id = ?;",
      [id],
    );
    return result[0];
  }

  static async createGenre(genre) {
    const existingGenre = await this.getAllGenres({ name: genre.name });
    if (existingGenre.length > 0) return null;

    await connection.query(
      "INSERT INTO genres (name, description) VALUES (?, ?);",
      [genre.name, genre.description],
    );

    return this.getAllGenres({ name: genre.name });
  }

  static async updateGenre(id, genre) {
    const genreToUpdate = await this.getGenreById(id);

    if (!genreToUpdate) {
      return null;
    }

    await connection.query(
      "UPDATE genres SET name = COALESCE(?, name), description = COALESCE(?, description) WHERE id = ?;",
      [genre.name, genre.description, id],
    );

    return this.getGenreById(id);
  }

  static async deleteGenre(id) {
    const genreToDelete = await this.getGenreById(id);

    if (!genreToDelete) {
      return null;
    }

    await connection.query("DELETE FROM genres WHERE id = ?;", [id]);
    return genreToDelete;
  }
}
