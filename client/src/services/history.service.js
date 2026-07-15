import api from "./api";

export const getWatchHistory = async () => {
  try {
    const res = await api.get("/users/history");
    return res.data;
  } catch (error) {
    console.log("Get watch history error: ", error);
  }
};

export const removeFromHistory = async (videoId) => {
  try {
    const res = await api.delete(`/users/history/${videoId}`);
    return res.data;
  } catch (error) {
    console.log("Remove from history error: ", error);
  }
};

export const clearWatchHistory = async () => {
  try {
    const res = await api.delete("/users/history");
    return res.data;
  } catch (error) {
    console.log("Clear watch history error: ", error);
  }
};
