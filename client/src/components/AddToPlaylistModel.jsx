import { useEffect, useState } from "react";
import { X, Plus, Check } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  getUserPlaylists,
  addVideoToPlaylist,
} from "../services/playlist.service";

import {
  closeAddToPlaylistModal,
  openAddToPlaylistModal,
  setPlaylists,
} from "../store/slices/playlistSlice";

const AddToPlaylistModal = ({ videoId }) => {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { playlists, isAddToPlaylistOpen, selectedVideoId } = useSelector(
    (state) => state.playlist,
  );

  const [loading, setLoading] = useState(false);
  const [addingId, setAddingId] = useState("");

  const handleClose = () => {
    dispatch(closeAddToPlaylistModal());
  };

  useEffect(() => {
    if (!isAddToPlaylistOpen) return;

    fetchPlaylists();
  }, [isAddToPlaylistOpen]);

  const fetchPlaylists = async () => {
    try {
      setLoading(true);

      const res = await getUserPlaylists(user._id);

      dispatch(setPlaylists(res.data));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (playlistId) => {
    try {
      setAddingId(playlistId);

      await addVideoToPlaylist(playlistId, selectedVideoId);

      dispatch(
        setPlaylists(
          playlists.map((playlist) =>
            playlist._id === playlistId
              ? {
                  ...playlist,
                  totalVideos: playlist.totalVideos + 1,
                }
              : playlist,
          ),
        ),
      );

      alert("Video added successfully.");
      dispatch(closeAddToPlaylistModal());
    } catch (error) {
      console.log(error);

      alert(
        error?.response?.data?.message || "Unable to add video to playlist.",
      );
    } finally {
      setAddingId("");
    }
  };

  if (!isAddToPlaylistOpen) return null;

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl w-full max-w-md"
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-xl font-semibold">Save to Playlist</h2>

          <button
            onClick={handleClose}
            className="hover:bg-gray-100 rounded-full p-2"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}

        <div className="max-h-96 overflow-y-auto">
          {loading ? (
            <div className="py-10 text-center">Loading playlists...</div>
          ) : playlists.length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              No playlists found.
              <br />
              Create one first.
            </div>
          ) : (
            playlists.map((playlist) => (
              <div
                key={playlist._id}
                className="flex items-center justify-between px-5 py-4 border-b hover:bg-gray-50"
              >
                <div>
                  <h3 className="font-medium">{playlist.name}</h3>

                  <p className="text-sm text-gray-500">
                    {playlist.totalVideos} videos
                  </p>
                </div>

                <button
                  disabled={addingId === playlist._id}
                  onClick={() => handleAdd(playlist._id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg disabled:opacity-60 flex items-center gap-2"
                >
                  {addingId === playlist._id ? (
                    <>
                      <Check size={16} />
                      Adding...
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      Add
                    </>
                  )}
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}

        <div className="border-t p-4 flex justify-end">
          <button
            onClick={handleClose}
            className="px-5 py-2 rounded-lg border hover:bg-gray-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddToPlaylistModal;
