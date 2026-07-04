import api from "./api";

export const uploadVideos = async (formData) => {
  try {
    const res = await api.post("/videos/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  } catch (error) {
    console.log("Video Upload Error: ", error);
  }
};
