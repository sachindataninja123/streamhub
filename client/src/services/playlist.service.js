import api from "./api";

// Create Playlist
export const createPlayList = async (data) => {
  try {
    const res = await api.post("/playlist/create", data);

    return res.data;
  } catch (error) {
    console.log("error");
    throw error;
  }
};

// Get User Playlists
export const getUserPlaylists = async (userId) => {
  try {
    const res = await api.get(`/playlist/user/${userId}`);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};

// Get Playlist By Id
export const getPlaylistById = async (playlistId) => {
  try {
    const res = await api.get(`/playlist/${playlistId}`);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};

// Update Playlist
export const updatePlaylist = async (playlistId, data) => {
  try {
    const res = await api.patch(`/playlist/update/${playlistId}`, data);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};

// Delete Playlist
export const deletePlaylist = async (playlistId) => {
  try {
    const res = await api.delete(`/playlist/delete/${playlistId}`);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};

// Add Video
export const addVideoToPlaylist = async (playlistId, videoId) => {
  try {
    const res = await api.patch(`/playlist/add/${videoId}/${playlistId}`);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};

// Remove Video
export const removeVideoFromPlaylist = async (playlistId, videoId) => {
  try {
    const res = await api.patch(`/playlist/remove/${videoId}/${playlistId}`);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};
