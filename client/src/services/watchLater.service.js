import api from "./api";

export const toggleSavedForLater = async (videoId) => {
  try {
    const res = await api.post(`/watch-later/${videoId}/toggle`);
    return res.data;
  } catch (error) {
    console.log("Toggle saved for later video : ", error);
  }
};

export const getSavedVideos = async () => {
  try {
    const res = await api.get("/watch-later");
    return res.data;
  } catch (error) {
    console.log("Get saved videos error:", error);
  }
};

export const checkIsSaved = async (videoId) => {
  try {
    const res = await api.get(`/watch-later/${videoId}/status`);
    return res.data;
  } catch (error) {
    console.log("check saved status error :", error);
  }
};
