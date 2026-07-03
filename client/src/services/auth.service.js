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
