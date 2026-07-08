import { Trash2 } from "lucide-react";

const DeleteTweetModal = ({ open, onClose, onConfirm }) => {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-sm p-7 text-center shadow-xl"
      >
        {/* Icon */}
        <div className="w-13 h-13 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
          <Trash2 size={22} className="text-red-600" />
        </div>

        {/* Text */}
        <h2 className="text-base font-semibold text-gray-900">
          Delete this post?
        </h2>
        <p className="text-sm text-gray-400 mt-2 leading-relaxed">
          This post will be permanently deleted. <br />
          This action cannot be undone.
        </p>

        {/* Buttons */}
        <div className="flex gap-2 mt-6">
          <button
            onClick={onClose}
            className="flex-1 h-9 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 h-9 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors flex items-center justify-center gap-1.5"
          >
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteTweetModal;
