import api from "./api";

export const toggleVideoLike = async (videoId) => {
  try {
    const res = await api.post(`/likes/video/${videoId}`);

    return res.data;
  } catch (error) {
    console.log("Toggle video like error:", error);
    throw error;
  }
};

export const getLikedVideos = async () => {
  try {
    const res = await api.get("/likes/videos");
    return res.data;
  } catch (error) {
    console.log("get liked Video error: ", error);
    throw error;
  }
};

export const toggleCommentLike = async (commentId) => {
  try {
    const res = await api.post(`/likes/comment/${commentId}`);

    return res.data;
  } catch (error) {
    console.log("Toggle Comment Error:", error);
  }
};

export const toggleTweetLike = async (tweetId) => {
  try {
    const res = await api.post(`/likes/tweet/${tweetId}`);
    
    return res.data;
  } catch (error) {
    console.log("Toggle Tweet Like Error:", error);

    throw error;
  }
};
