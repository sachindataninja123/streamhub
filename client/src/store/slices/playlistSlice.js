import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  playlists: [],
  currentPlaylist: null,
  isCreateModalOpen: false,
};

const playlistSlice = createSlice({
  name: "playlist",
  initialState,
  reducers: {
    setPlaylists: (state, action) => {
      state.playlists = action.payload;
    },

    addPlaylist: (state, action) => {
      state.playlists.unshift(action.payload);
    },

    removePlaylist: (state, action) => {
      state.playlists = state.playlists.filter(
        (playlist) => playlist._id !== action.payload,
      );
    },

    updatePlaylist: (state, action) => {
      const index = state.playlists.findIndex(
        (playlist) => playlist._id === action.payload._id,
      );

      if (index !== -1) {
        state.playlists[index] = action.payload;
      }
    },

    setCurrentPlaylist: (state, action) => {
      state.currentPlaylist = action.payload;
    },

    clearCurrentPlaylist: (state) => {
      state.currentPlaylist = null;
    },

    openCreatePlaylistModal: (state) => {
      state.isCreateModalOpen = true;
    },

    closeCreatePlaylistModal: (state) => {
      state.isCreateModalOpen = false;
    },
  },
});

export const {
  setPlaylists,
  addPlaylist,
  removePlaylist,
  updatePlaylist,
  setCurrentPlaylist,
  openCreatePlaylistModal,
  closeCreatePlaylistModal,
} = playlistSlice.actions;

export default playlistSlice.reducer;
