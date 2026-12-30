import z from "zod";
import {
  validateReview,
  validatePartialReview,
} from "../schemas/review.schema.js";

const isValidUuid = (id) => z.uuid().safeParse(id).success;

export class ReviewsController {
  constructor({ reviewsModel }) {
    this.reviewsModel = reviewsModel;
  }

  getAllReviews = async (req, res) => {
    const { movie_id, user_id, rating, limit, offset } = req.query;

    if (user_id && !isValidUuid(user_id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user_id UUID" });
    }

    const reviews = await this.reviewsModel.getAllReviews({
      movie_id: movie_id ? Number(movie_id) : undefined,
      user_id,
      rating: rating !== undefined ? Number(rating) : undefined,
      limit: parseInt(limit) || undefined,
      offset: parseInt(offset) || undefined,
    });

    res.status(200).json({
      success: true,
      message: "Reviews retrieved successfully",
      data: reviews,
    });
  };

  getReviewById = async (req, res) => {
    const { id } = req.params;
    if (!isValidUuid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid review ID" });
    }

    const review = await this.reviewsModel.getReviewById(id);
    if (!review) {
      return res
        .status(404)
        .json({ success: false, message: "Review not found" });
    }

    res.status(200).json({
      success: true,
      message: "Review retrieved successfully",
      data: review,
    });
  };

  createReview = async (req, res) => {
    const { error, data } = validateReview(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const newReview = await this.reviewsModel.createReview(data);
    res.status(201).json({
      success: true,
      message: "Review created successfully",
      data: newReview,
    });
  };

  updateReview = async (req, res) => {
    const { id } = req.params;
    if (!isValidUuid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid review ID" });
    }

    const { error } = validatePartialReview(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const updatedReview = await this.reviewsModel.updateReview(id, req.body);
    if (!updatedReview) {
      return res
        .status(404)
        .json({ success: false, message: "Review not found" });
    }

    res.status(200).json({
      success: true,
      message: "Review updated successfully",
      data: updatedReview,
    });
  };

  deleteReview = async (req, res) => {
    const { id } = req.params;
    if (!isValidUuid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid review ID" });
    }

    const deletedReview = await this.reviewsModel.deleteReview(id);
    if (!deletedReview) {
      return res
        .status(404)
        .json({ success: false, message: "Review not found" });
    }

    res.status(200).json({
      success: true,
      message: "Review deleted successfully",
      data: deletedReview,
    });
  };
}
