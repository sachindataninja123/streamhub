import { useState } from "react";
import { X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import { createPlaylist } from "../services/playlist.service";

import {
  addPlaylist,
  closeCreatePlaylistModal,
} from "../store/slices/playlistSlice";

const CreatePlaylistModal = () => {
  const dispatch = useDispatch();

  const { isCreateModalOpen } = useSelector((state) => state.playlist);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isCreateModalOpen) return null;

  const handleClose = () => {
    setName("");
    setDescription("");

    dispatch(closeCreatePlaylistModal());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !description.trim()) {
      return alert("Please fill all fields.");
    }

    try {
      setLoading(true);

      const res = await createPlaylist({
        name,
        description,
      });

      dispatch(addPlaylist(res.data));

      handleClose();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to create playlist");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-black/50 flex justify-center items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl w-full max-w-lg"
      >
        {/* Header */}

        <div className="flex justify-between items-center border-b p-5">
          <h2 className="text-xl font-semibold">Create Playlist</h2>

          <button
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X />
          </button>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              Playlist Name
            </label>

            <input
              type="text"
              placeholder="React Tutorials"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>

            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write description..."
              className="w-full border rounded-lg px-4 py-3 resize-none outline-none"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2 rounded-lg border"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
            >
              {loading ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePlaylistModal;
