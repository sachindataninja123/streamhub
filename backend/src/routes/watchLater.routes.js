import express from "express";
import {
  checkIsSaved,
  getWatchLaterVideos,
  toggleSaveForLater,
} from "../controllers/watchLater.controller.js";

import isAuth from "../middlewares/auth.middleware.js";

const watchLaterRouter = express.Router();

watchLaterRouter.get("/", isAuth, getWatchLaterVideos);
watchLaterRouter.post("/:videoId/toggle", isAuth, toggleSaveForLater);
watchLaterRouter.get("/:videoId/status", isAuth, checkIsSaved);

export default watchLaterRouter;
