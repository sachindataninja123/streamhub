import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  savedVideos: [],
  savedIds: [], // quick lookup for "is this video saved" without looping every render
};

const watchLaterSlice = createSlice({
  name: "watchLater",
  initialState,
  reducers: {
    // watchLaterSlice.js
    setSavedVideos: (state, action) => {
      const videos = Array.isArray(action.payload) ? action.payload : [];
      state.savedVideos = videos;
      state.savedIds = videos.map((v) => v._id);
    },
    addSavedVideo: (state, action) => {
      if (!state.savedIds.includes(action.payload._id)) {
        state.savedVideos.unshift(action.payload);
        state.savedIds.push(action.payload._id);
      }
    },
    removeSavedVideo: (state, action) => {
      state.savedVideos = state.savedVideos.filter(
        (v) => v._id !== action.payload,
      );
      state.savedIds = state.savedIds.filter((id) => id !== action.payload);
    },
  },
});

export const { setSavedVideos, addSavedVideo, removeSavedVideo } =
  watchLaterSlice.actions;

export default watchLaterSlice.reducer;
