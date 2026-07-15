import mongoose from "mongoose";
import { asyncHandler } from "../utils/asyncHandler.js";
import WatchLater from "../models/watchLater.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const toggleSaveForLater = asyncHandler(async (req, res) => {
  const { videoId } = req.params;
  const userId = req.user._id;

  if (
    !mongoose.Types.ObjectId.isValid(videoId) ||
    !mongoose.Types.ObjectId.isValid(userId)
  ) {
    throw new ApiError(400, "Invalid videoId or userId");
  }

  const existingEntry = await WatchLater.findOne({
    user: userId,
    video: videoId,
  });

  if (existingEntry) {
    await WatchLater.deleteOne({ _id: existingEntry._id });
    return res
      .status(200)
      .json(new ApiResponse(200, { saved: false }, "Removed from watch later"));
  } else {
    const newEntry = await WatchLater.create({ user: userId, video: videoId });
    return res
      .status(201)
      .json(
        new ApiResponse(
          200,
          { saved: true, entry: newEntry },
          "Added to watch later"
        )
      );
  }
});

export const getWatchLaterVideos = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw new ApiError(400, "Invalid userId");
  }

  const watchLaterVideos = await WatchLater.find({ user: userId })
    .populate({
      path: "video",
      populate: { path: "owner", select: "username avatar" },
    })
    .sort({ createdAt: -1 });

  const videos = watchLaterVideos.map((entry) => entry.video).filter(Boolean); // filter(Boolean) drops entries where the video was deleted

  return res
    .status(200)
    .json(
      new ApiResponse(200, { videos: videos }, "Fetched watch later videos")
    );
});

export const checkIsSaved = asyncHandler(async (req, res) => {
  const { videoId } = req.params;

  if (
    !mongoose.Types.ObjectId.isValid(videoId) ||
    !mongoose.Types.ObjectId.isValid(req.user._id)
  ) {
    throw new ApiError(400, "Invalid videoId or userId");
  }

  const exists = await WatchLater.exists({
    user: req.user._id,
    video: videoId,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, { saved: !!exists }, "Checked"));
});
