import Notification from "../models/notification.model.js";
import { io, onlineUsers } from "../socket/socket.js";

export const createNotification = async ({
  recipient,
  sender,
  type,
  message,
  video = null,
  comment = null,
  playlist = null,
}) => {
  if (recipient.toString() === sender.toString()) {
    return;
  }

  const notification = await Notification.create({
    recipient,
    sender,
    type,
    message,
    video,
    comment,
    playlist,
  });

  const populatedNotification = await Notification.findById(notification._id)
    .populate("sender", "username avatar")
    .populate("video", "title thumbnail")
    .populate("comment", "content")
    .populate("playlist", "name");

  const socketId = onlineUsers.get(recipient.toString());

  console.log("Recipient:", recipient.toString());
  console.log("Socket ID:", socketId);

  if (socketId ) {
    console.log("Sending notification...");
    io.to(socketId).emit("notification", populatedNotification);
  }

  if (socketId) {
    io.to(socketId).emit("notification", populatedNotification);
  }

  return populatedNotification;
};
