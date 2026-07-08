import api from "./api";

export const createTweet = async (data) => {
  try {
    const res = await api.post("/tweets/create", data);
    return res.data;
  } catch (error) {
    console.log("Create tweet error:", error);
    throw error;
  }
};

export const getAllTweets = async () => {
  try {
    const res = await api.get("/tweets/all");
    return res.data;
  } catch (error) {
    console.log("Get all tweets error:", error);
    throw error;
  }
};

export const getUserTweets = async (userId) => {
  try {
    const res = await api.get(`/tweets/user/${userId}`);
    return res.data;
  } catch (error) {
    console.log("Get user tweets error:", error);
    throw error;
  }
};

export const updateTweet = async (tweetId, data) => {
  try {
    const res = await api.patch(`/tweets/update/${tweetId}`, data);

    return res.data.data;
  } catch (error) {
    console.log("Update tweet error:", error);
    throw error;
  }
};

export const deleteTweet = async (tweetId) => {
  try {
    const res = await api.delete(`/tweets/delete/${tweetId}`);
    return res.data;
  } catch (error) {
    console.log("Delete tweet error:", error);
    throw error;
  }
};
