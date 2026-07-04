import axios from "axios";

export const uploadVideo = async (formData) => {
  try {
    const res = await axios.post("/videos/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      withCredentials: true,
    });
  } catch (error) {
    console.log("Video Upload Error: ", error);
  }
};
