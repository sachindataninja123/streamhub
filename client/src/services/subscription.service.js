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

export const toGetSubscribers = async (channelId) => {
  try {
    const res = await api.get(`/subscription/subscribers/${channelId}`);

    return res.data;
  } catch (error) {
    console.log("Get subscribers error:", error);
    throw error;
  }
};

export const getSubscribedChannels = async (subscriberId) => {
  try {
    const res = await api.get(`/subscription/channels/${subscriberId}`);

    return res.data;
  } catch (error) {
    console.log("Get subscription error: ", error);
  }
};
