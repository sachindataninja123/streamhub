import { AlertTriangle } from "lucide-react";

const DeleteTweetModal = ({ open, onClose, onConfirm }) => {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl w-105 p-6"
      >
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center">
            <AlertTriangle className="text-red-600" size={28} />
          </div>
        </div>

        <h2 className="text-xl font-semibold text-center">
          Delete Post?
        </h2>

        <p className="text-center text-gray-500 mt-3">
          This action cannot be undone.
        </p>

        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="flex-1 border rounded-lg py-2"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="flex-1 bg-red-600 text-white rounded-lg py-2 hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteTweetModal;