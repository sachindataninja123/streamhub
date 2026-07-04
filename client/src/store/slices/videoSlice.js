import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  videos: [],
  currentVideo: null,

  isLoading: false,
  uploading: false,
  updating: false,
  deleting: false,

  error: null,
};

const videoSlice = createSlice({
  name: "video",
  initialState,

  reducers: {
    // ==========================
    // Videos
    // ==========================

    setVideos: (state, action) => {
      state.videos = action.payload;
    },

    addVideo: (state, action) => {
      state.videos.unshift(action.payload);
    },

    updateVideo: (state, action) => {
      const updatedVideo = action.payload;

      const index = state.videos.findIndex(
        (video) => video._id === updatedVideo._id,
      );

      if (index !== -1) {
        state.videos[index] = updatedVideo;
      }

      if (state.currentVideo && state.currentVideo._id === updatedVideo._id) {
        state.currentVideo = updatedVideo;
      }
    },

    deleteVideo: (state, action) => {
      const videoId = action.payload;

      state.videos = state.videos.filter((video) => video._id !== videoId);

      if (state.currentVideo && state.currentVideo._id === videoId) {
        state.currentVideo = null;
      }
    },

    // ==========================
    // Current Video
    // ==========================

    setCurrentVideo: (state, action) => {
      state.currentVideo = action.payload;
    },

    clearCurrentVideo: (state) => {
      state.currentVideo = null;
    },

    // ==========================
    // Loading States
    // ==========================

    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },

    setUploading: (state, action) => {
      state.uploading = action.payload;
    },

    setUpdating: (state, action) => {
      state.updating = action.payload;
    },

    setDeleting: (state, action) => {
      state.deleting = action.payload;
    },

    // ==========================
    // Error
    // ==========================

    setError: (state, action) => {
      state.error = action.payload;
    },

    clearError: (state) => {
      state.error = null;
    },

    // ==========================
    // Reset
    // ==========================

    resetVideoState: () => initialState,
  },
});

export const {
  setVideos,
  addVideo,
  updateVideo,
  deleteVideo,

  setCurrentVideo,
  clearCurrentVideo,

  setLoading,
  setUploading,
  setUpdating,
  setDeleting,

  setError,
  clearError,

  resetVideoState,
} = videoSlice.actions;

export default videoSlice.reducer;
