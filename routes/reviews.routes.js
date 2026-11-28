import { Router } from "express";
import { ReviewsController } from "../controllers/reviews.controller.js";

export const createReviewsRouter = ({ reviewsModel }) => {
  const reviewsRouter = Router();

  const reviewsController = new ReviewsController({
    reviewsModel,
  });

  reviewsRouter.get("/", reviewsController.getAllReviews);
  reviewsRouter.get("/:id", reviewsController.getReviewById);
  reviewsRouter.post("/", reviewsController.createReview);
  reviewsRouter.patch("/:id", reviewsController.updateReview);
  reviewsRouter.delete("/:id", reviewsController.deleteReview);

  return reviewsRouter;
};
