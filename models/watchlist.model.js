import { randomUUID } from "node:crypto";
import { DbConection } from "../config/db.js";

const connection = DbConection();

export class WatchlistModel {
  static async getAllWatchlists({
    user_id,
    movie_id,
    limit = 10,
    offset = 0,
  } = {}) {
    const conditions = [];
    const params = [];

    if (user_id) {
      conditions.push("w.user_id = UUID_TO_BIN(?)");
      params.push(user_id);
    }

    if (movie_id) {
      conditions.push("w.movie_id = ?");
      params.push(movie_id);
    }

    params.push(limit, offset);

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const [result] = await connection.query(
      `SELECT BIN_TO_UUID(w.id) AS id, BIN_TO_UUID(w.user_id) AS user_id, w.movie_id, m.title AS movie_title, w.created_at
       FROM watchlists w
       LEFT JOIN movies m ON m.id = w.movie_id
       ${whereClause}
       ORDER BY w.created_at DESC LIMIT ? OFFSET ?;`,
      params,
    );
    return result;
  }

  static async getWatchlistById(id) {
    const [result] = await connection.query(
      `SELECT BIN_TO_UUID(w.id) AS id, BIN_TO_UUID(w.user_id) AS user_id, w.movie_id, m.title AS movie_title, w.created_at
       FROM watchlists w
       LEFT JOIN movies m ON m.id = w.movie_id
       WHERE w.id = UUID_TO_BIN(?);`,
      [id],
    );
    return result[0];
  }

  static async createWatchlist({ user_id, movie_id }) {
    const existing = await this.getAllWatchlists({ user_id, movie_id });
    if (existing.length > 0) {
      return null;
    }

    const id = randomUUID();
    await connection.query(
      "INSERT INTO watchlists (id, user_id, movie_id) VALUES (UUID_TO_BIN(?), UUID_TO_BIN(?), ?);",
      [id, user_id, movie_id],
    );

    return this.getWatchlistById(id);
  }

  static async updateWatchlist(id, data) {
    const existing = await this.getWatchlistById(id);
    if (!existing) {
      return null;
    }

    await connection.query(
      `UPDATE watchlists
       SET user_id = COALESCE(UUID_TO_BIN(?), user_id),
           movie_id = COALESCE(?, movie_id)
       WHERE id = UUID_TO_BIN(?);`,
      [data.user_id ?? null, data.movie_id ?? null, id],
    );

    return this.getWatchlistById(id);
  }

  static async deleteWatchlist(id) {
    const watchlistToDelete = await this.getWatchlistById(id);
    if (!watchlistToDelete) {
      return null;
    }

    await connection.query(
      "DELETE FROM watchlists WHERE id = UUID_TO_BIN(?);",
      [id],
    );
    return watchlistToDelete;
  }
}
