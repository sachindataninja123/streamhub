import api from "./api";

export const registerUser = async (formData) => {
  try {
    const res = await api.post("/users/register", formData);

    return res.data;
  } catch (error) {
    console.log("SERVICE ERROR:", error);
    throw error;
  }
};

export const loginUser = async (data) => {
  const res = await api.post("/users/login", data);
  return res.data;
};
