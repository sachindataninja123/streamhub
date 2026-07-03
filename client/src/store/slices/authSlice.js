import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: localStorage.getItem("token") || null,
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload.data.user;
      state.accessToken = action.payload.data.accessToken;
      state.isLoggedIn = true;
      localStorage.setItem("token", action.payload.data.accessToken);
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isLoggedIn = false;
      localStorage.removeItem("token");
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
    },
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
      localStorage.setItem("token", action.payload);
    },
  },
});

export const { login, logout, setUser, setAccessToken } = authSlice.actions;
export default authSlice.reducer;
