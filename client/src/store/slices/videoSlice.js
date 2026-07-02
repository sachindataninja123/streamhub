import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  videos: [],
  currentVideo: null,
  isLoading: false,
  error: null,
};

const videoSlice = createSlice({
  name: "video",
  initialState,
  reducers: {
    setVideos: (state, action) => {
      state.videos = action.payload;
    },
    setCurrentVideo: (state, action) => {
      state.currentVideo = action.payload;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearCurrentVideo: (state) => {
      state.currentVideo = null;
    },
  },
});

export const {
  setVideos,
  setCurrentVideo,
  setLoading,
  setError,
  clearCurrentVideo,
} = videoSlice.actions;
export default videoSlice.reducer;