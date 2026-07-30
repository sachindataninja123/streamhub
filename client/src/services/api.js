import axios from "axios";

const api = axios.create({
  baseURL: "https://streamhub-backend-j0ea.onrender.com/api/v1",
  withCredentials: true,
});

export default api;
