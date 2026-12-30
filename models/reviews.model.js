import { randomUUID } from "node:crypto";
import { DbConection } from "../config/db.js";

const connection = DbConection();

export class ReviewsModel {
  static async getAllReviews({
    movie_id,
    user_id,
    rating,
    limit,
    offset,
  } = {}) {
    const conditions = [];
    const params = [];

    if (movie_id) {
      conditions.push("r.movie_id = ?");
      params.push(movie_id);
    }

    if (user_id) {
      conditions.push("r.user_id = UUID_TO_BIN(?)");
      params.push(user_id);
    }

    if (rating !== undefined) {
      conditions.push("r.rating >= ?");
      params.push(rating);
    }

    params.push(limit, offset);

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const [result] = await connection.query(
      `SELECT BIN_TO_UUID(r.id) AS id, r.movie_id, BIN_TO_UUID(r.user_id) AS user_id, u.username, r.review, r.rating, r.created_at
       FROM reviews r
       LEFT JOIN users u ON u.id = r.user_id
       ${whereClause}
       ORDER BY r.created_at DESC LIMIT ? OFFSET ?;`,
      params,
    );
    return result;
  }

  static async getReviewById(id) {
    const [result] = await connection.query(
      `SELECT BIN_TO_UUID(r.id) AS id, r.movie_id, BIN_TO_UUID(r.user_id) AS user_id, u.username, r.review, r.rating, r.created_at
       FROM reviews r
       LEFT JOIN users u ON u.id = r.user_id
       WHERE r.id = UUID_TO_BIN(?);`,
      [id],
    );
    return result[0];
  }

  static async createReview({ movie_id, user_id, review, rating }) {
    const id = randomUUID();
    await connection.query(
      "INSERT INTO reviews (id, movie_id, user_id, review, rating) VALUES (UUID_TO_BIN(?), ?, UUID_TO_BIN(?), ?, ?);",
      [id, movie_id, user_id, review, rating],
    );

    return this.getReviewById(id);
  }

  static async updateReview(id, data) {
    const reviewToUpdate = await this.getReviewById(id);
    if (!reviewToUpdate) {
      return null;
    }

    await connection.query(
      `UPDATE reviews
       SET review = COALESCE(?, review),
           rating = COALESCE(?, rating)
       WHERE id = UUID_TO_BIN(?);`,
      [data.review ?? null, data.rating ?? null, id],
    );

    return this.getReviewById(id);
  }

  static async deleteReview(id) {
    const reviewToDelete = await this.getReviewById(id);
    if (!reviewToDelete) {
      return null;
    }

    await connection.query("DELETE FROM reviews WHERE id = UUID_TO_BIN(?);", [
      id,
    ]);
    return reviewToDelete;
  }
}
