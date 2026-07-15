import express from "express";
import {
  checkIfVideoIsSaved,
  getWatchLaterVideos,
  toggleSaveForLater,
} from "../controllers/watchLater.controller.js";

import isAuth from "../middlewares/auth.middleware";

const watchLaterRouter = express.Router();

watchLaterRouter.get("/", isAuth, getWatchLaterVideos);
watchLaterRouter.post("/:videoId/toggle", isAuth, toggleSaveForLater);
watchLaterRouter.get("/:videoId/status", isAuth, checkIfVideoIsSaved);

export default watchLaterRouter;
