import api from "./api";

export const registerUser = async (formData) => {
  try {
    const res = await api.post("/users/register", formData);

    return res.data;
  } catch (error) {
    console.log("REGISTER SERVICE ERROR:", error);
    throw error;
  }
};

export const loginUser = async (data) => {
  try {
    const res = await api.post("/users/login", data);
    return res.data;
  } catch (error) {
    console.log("LOGIN SERVICE ERROR:", error);
    throw error;
  }
};

export const getCurrentUser = async () => {
  try {
    const res = await api.get("/users/get-me");
    return res.data;
  } catch (error) {
    console.log("GET-ME SERVICE ERROR:", error);
    throw error;
  }
};

export const updateAccount = async (data) => {
  try {
    const res = await api.patch("/users/update-details", data);

    return res.data;
  } catch (error) {
    console.log("Update Account error", error);
  }
};

export const updatePassword = async (data) => {
  try {
    const res = await api.patch("/users/change-password", data);
    return res.data;
  } catch (error) {
    console.log("Password update error: ", error);
  }
};

export const updateAvatar = async (formData) => {
  try {
    const res = await api.patch("/users/update-avatar", formData);
    return res.data;
  } catch (error) {
    console.log("Avatar updation error: ", error);
  }
};

export const updateCoverImage = async (formData) => {
  try {
    const res = await api.patch("/users/update-coverImage", formData);
    return res.data;
  } catch (error) {
    console.log("CoverImage updation error: ", error);
  }
};

export const logoutUser = async () => {
  try {
    const res = await api.post("/users/logout");
    return res.data;
  } catch (error) {
    console.log("Logout error: ", error);
  }
};

export const getUserChannel = async (username) => {
  try {
    const res = await api.get(`/users/channel/${username}`);

    return res;
  } catch (error) {
    console.log("Get myChannel error :", error);
  }
};

export const getWatchHistory = async () => {
  try {
    const res = await api.get("/users/history");

    return res.data;
  } catch (error) {
    console.log("Watch history error :", error);
    throw error;
  }
};
