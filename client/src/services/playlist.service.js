import api from "./api";

// Create Playlist
export const createPlaylist = async (data) => {
  try {
    const res = await api.post("/playlists/create", data);

    return res.data;
  } catch (error) {
    console.log("error");
    throw error;
  }
};

// Get User Playlists
export const getUserPlaylists = async (userId) => {
  try {
    const res = await api.get(`/playlists/user/${userId}`);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};

// Get Playlist By Id
export const getPlaylistById = async (playlistId) => {
  try {
    const res = await api.get(`/playlists/${playlistId}`);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};

// Update Playlist
export const updatePlaylist = async (playlistId, data) => {
  try {
    const res = await api.patch(`/playlists/update/${playlistId}`, data);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};

// Delete Playlist
export const deletePlaylist = async (playlistId) => {
  try {
    const res = await api.delete(`/playlists/delete/${playlistId}`);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};

// Add Video
export const addVideoToPlaylist = async (playlistId, videoId) => {
  try {
    const res = await api.patch(`/playlists/add/${videoId}/${playlistId}`);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};

// Remove Video
export const removeVideoFromPlaylist = async (playlistId, videoId) => {
  try {
    const res = await api.patch(`/playlists/remove/${videoId}/${playlistId}`);

    return res.data;
  } catch (error) {
    console.log(error);

    throw error;
  }
};
