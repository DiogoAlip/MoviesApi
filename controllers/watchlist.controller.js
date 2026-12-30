import z from "zod";
import {
  validateWatchlist,
  validatePartialWatchlist,
} from "../schemas/watchlist.schema.js";

const isValidUuid = (id) => z.uuid().safeParse(id).success;

export class WatchlistController {
  constructor({ watchlistModel }) {
    this.watchlistModel = watchlistModel;
  }

  getAllWatchlists = async (req, res) => {
    const { user_id, movie_id, limit, offset } = req.query;

    if (user_id && !isValidUuid(user_id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user_id UUID" });
    }

    const watchlists = await this.watchlistModel.getAllWatchlists({
      user_id,
      movie_id: movie_id ? Number(movie_id) : undefined,
      limit: parseInt(limit) || undefined,
      offset: parseInt(offset) || undefined,
    });

    res.status(200).json({
      success: true,
      message: "Watchlist retrieved successfully",
      data: watchlists,
    });
  };

  getWatchlistById = async (req, res) => {
    const { id } = req.params;
    if (!isValidUuid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid watchlist ID" });
    }

    const watchlist = await this.watchlistModel.getWatchlistById(id);
    if (!watchlist) {
      return res
        .status(404)
        .json({ success: false, message: "Watchlist item not found" });
    }

    res.status(200).json({
      success: true,
      message: "Watchlist item retrieved successfully",
      data: watchlist,
    });
  };

  createWatchlist = async (req, res) => {
    const { error, data } = validateWatchlist(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const newWatchlist = await this.watchlistModel.createWatchlist(data);
    if (!newWatchlist) {
      return res.status(409).json({
        success: false,
        message: "Movie already exists in user's watchlist",
      });
    }

    res.status(201).json({
      success: true,
      message: "Watchlist item created successfully",
      data: newWatchlist,
    });
  };

  updateWatchlist = async (req, res) => {
    const { id } = req.params;
    if (!isValidUuid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid watchlist ID" });
    }

    const { error, data } = validatePartialWatchlist(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const updatedWatchlist = await this.watchlistModel.updateWatchlist(
      id,
      data,
    );
    if (!updatedWatchlist) {
      return res
        .status(404)
        .json({ success: false, message: "Watchlist item not found" });
    }

    res.status(200).json({
      success: true,
      message: "Watchlist item updated successfully",
      data: updatedWatchlist,
    });
  };

  deleteWatchlist = async (req, res) => {
    const { id } = req.params;
    if (!isValidUuid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid watchlist ID" });
    }

    const deletedWatchlist = await this.watchlistModel.deleteWatchlist(id);
    if (!deletedWatchlist) {
      return res
        .status(404)
        .json({ success: false, message: "Watchlist item not found" });
    }

    res.status(200).json({
      success: true,
      message: "Watchlist item deleted successfully",
      data: deletedWatchlist,
    });
  };
}
