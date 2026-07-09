import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { updatePlaylist } from "../services/playlist.service";
import Modal from "./Modal";
import { useNavigate } from "react-router-dom";

const MAX_TITLE = 100;
const MAX_DESCRIPTION = 300;

const EditPlaylistModal = ({ open, onClose, playlist, onUpdated }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (open && playlist) {
      setTitle(playlist.name || "");
      setDescription(playlist.description || "");
      setError("");
    }
  }, [open, playlist]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Give your playlist a title.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const res = await updatePlaylist(playlist._id, {
        name: trimmedTitle,
        description: description.trim(),
      });

      onUpdated(res.data);
      onClose();
      navigate(`/playlist/${playlist._id}`);
    } catch (err) {
      console.log(err);
      setError("Couldn't save changes. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Edit playlist">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="playlist-title"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Title
          </label>
          <input
            id="playlist-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value.slice(0, MAX_TITLE))}
            placeholder="My playlist"
            className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-shadow"
            autoFocus
          />
          <div className="flex justify-end mt-1">
            <span className="text-xs text-gray-400 font-mono">
              {title.length}/{MAX_TITLE}
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="playlist-description"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Description
          </label>
          <textarea
            id="playlist-description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value.slice(0, MAX_DESCRIPTION))
            }
            placeholder="What's this playlist about?"
            rows={3}
            className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-shadow resize-none"
          />
          <div className="flex justify-end mt-1">
            <span className="text-xs text-gray-400 font-mono">
              {description.length}/{MAX_DESCRIPTION}
            </span>
          </div>
        </div>

        {error && <p className="text-sm text-red-600 -mt-2">{error}</p>}

        <div className="flex gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg px-4 py-2.5 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 flex items-center justify-center gap-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg px-4 py-2.5 transition-colors cursor-pointer"
          >
            {submitting && <Loader2 size={16} className="animate-spin" />}
            {submitting ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditPlaylistModal;
