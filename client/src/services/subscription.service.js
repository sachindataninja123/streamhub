import api from "./api";

export const toggleSubscription = async (channelId) => {
  try {
    const res = await api.post(`/subscription/toggle/${channelId}`);

    return res.data;
  } catch (error) {
    console.log("Toggle subscription error: ", error);
    throw error;
  }
};
