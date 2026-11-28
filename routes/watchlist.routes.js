import { Router } from "express";
import { WatchlistController } from "../controllers/watchlist.controller.js";

export const createWatchlistRouter = ({ watchlistModel }) => {
  const watchlistRouter = Router();

  const watchlistController = new WatchlistController({
    watchlistModel,
  });

  watchlistRouter.get("/", watchlistController.getAllWatchlists);
  watchlistRouter.get("/:id", watchlistController.getWatchlistById);
  watchlistRouter.post("/", watchlistController.createWatchlist);
  watchlistRouter.patch("/:id", watchlistController.updateWatchlist);
  watchlistRouter.delete("/:id", watchlistController.deleteWatchlist);

  return watchlistRouter;
};
