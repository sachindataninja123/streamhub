import express from "express";
import isAuth from "../middlewares/auth.middleware.js";
import {
  deleteNotification,
  getNotifications,
  markAllNotificationAsRead,
  markNotificationAsRead,
} from "../controllers/notification.controller.js";

const notificationRouter = express.Router();

notificationRouter.get("/", isAuth, getNotifications);

notificationRouter.patch(
  "/:notificationId/read",
  isAuth,
  markNotificationAsRead
);

notificationRouter.patch("/read-all", isAuth, markAllNotificationAsRead);

notificationRouter.delete("/:notificationId", isAuth, deleteNotification);

export default notificationRouter;
