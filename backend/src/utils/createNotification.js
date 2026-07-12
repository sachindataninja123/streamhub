import Notification from "../models/notification.model.js";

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

  return Notification.create({
    recipient,
    sender,
    type,
    message,
    video,
    comment,
    playlist,
  });
};
