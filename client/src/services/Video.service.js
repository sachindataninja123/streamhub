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

export const getAllVideos = async () => {
  try {
    const res = await api.get("/videos");
    return res;
  } catch (error) {
    console.log("Video fetch error: ", error);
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
