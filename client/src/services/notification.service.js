import api from "./api";

export const getAllNotifications = async () => {
  try {
    const res = await api.get("/notifications");

    return res.data;
  } catch (error) {
    console.log("get All notification error: ", error);
  }
};

export const markNotificationAsRead = async (notificationId) => {
  try {
    const res = await api.patch(`notifications/${notificationId}/read`);

    return res.data;
  } catch (error) {
    console.log("Mark notification error: ", error);
  }
};

export const markAllNotificationRead = async () => {
  try {
    const res = await api.patch("notifications/read-all");

    return res.data;
  } catch (error) {
    console.log("Mark notification error: ", error);
  }
};

export const deleteNotification = async (notificationId) => {
  try {
    const res = await api.delete(`/notifications/${notificationId}`);

    return res.data;
  } catch (error) {
    console.log("Delete notification error: ", error);
  }
};
