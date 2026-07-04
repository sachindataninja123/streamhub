import api from "./api";

export const uploadVideos = async (formData) => {
  try {
    const res = await api.post("/videos/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data;
  } catch (error) {
    console.log("Video Upload Error: ", error);
  }
};

export const getAllVideos = async (params = {}) => {
  try {
    const res = await api.get("/videos", {
      params,
    });

    return res;
  } catch (error) {
    console.log("Video fetch error:", error);
    throw error;
  }
};

export const getVideoById = async (videoId) => {
  try {
    const res = await api.get(`/videos/${videoId}`);

    return res.data;
  } catch (error) {
    console.log("Single Video error :", error);
  }
};

export const deleteVideos = async (videoId) => {
  try {
    const res = await api.delete(`/videos/delete/${videoId}`);
    return res;
  } catch (error) {
    console.log("Delete video error:", error);
    throw error;
  }
};

export const updateVideoDetails = async (videoId, data) => {
  try {
    const res = await api.patch(`/videos/update/${videoId}`, data);

    return res.data;
  } catch (error) {
    console.log("Video update error:", error);
  }
};

export const updateVideoThumbnail = async (videoId, formData) => {
  try {
    const res = await api.patch(`/videos/thumbnail/${videoId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data;
  } catch (error) {
    console.log("video Thumbnail update error: ", error);
  }
};

export const togglePublishStatus = async (videoId) => {
  try {
    const res = await api.patch(`videos/toggle/publish/${videoId}`);

    return res;
  } catch (error) {
    console.log("Video publish error: ", error);
    throw error
  }
};
