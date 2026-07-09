import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { deletePlaylist } from "../services/playlist.service";
import Modal from "./Modal";


const DeleteConfirmModel = ({ open, onClose, playlist, onDeleted }) => {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setSubmitting(true);
    setError("");

    try {
      await deletePlaylist(playlist._id);
      onDeleted();
      onClose();
    } catch (err) {
      console.log(err);
      setError("Couldn't delete this playlist. Try again.");
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Delete playlist">
      <div className="flex gap-3.5">
        <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
          <Trash2 size={18} className="text-red-600" />
        </div>
        <p className="text-sm text-gray-600 leading-relaxed pt-1.5">
          Delete{" "}
          <span className="font-semibold text-gray-900">
            {playlist?.name}
          </span>
          ? This removes the playlist and its video order — the videos
          themselves stay on the platform. This can&apos;t be undone.
        </p>
      </div>

      {error && <p className="text-sm text-red-600 mt-4">{error}</p>}

      <div className="flex gap-3 pt-6">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg px-4 py-2.5 transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={submitting}
          className="flex-1 flex items-center justify-center gap-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg px-4 py-2.5 transition-colors cursor-pointer"
        >
          {submitting && <Loader2 size={16} className="animate-spin" />}
          {submitting ? "Deleting..." : "Delete playlist"}
        </button>
      </div>
    </Modal>
  );
};

export default DeleteConfirmModel;