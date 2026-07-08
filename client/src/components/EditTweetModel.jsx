import { useState, useEffect } from "react";
import { X } from "lucide-react";

const MAX = 500;

const EditTweetModal = ({ open, tweet, onClose, onSave }) => {
  const [content, setContent] = useState(tweet?.content ?? "");

  useEffect(() => {
    if (open) setContent(tweet?.content ?? "");
  }, [open, tweet]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl"
      >
        {/* Modal header */}
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-base font-semibold">Edit post</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
        <p className="text-xs text-gray-400 mb-4">
          Make changes to your community post
        </p>

        {/* Textarea */}
        <textarea
          rows={5}
          value={content}
          maxLength={MAX}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border border-gray-200 rounded-xl p-3 text-sm resize-none outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 leading-relaxed transition-colors"
          placeholder="What's on your mind?"
        />

        {/* Char count */}
        <div className="flex justify-between items-center mt-1.5">
          <span
            className={`text-xs ${content.length > MAX * 0.9 ? "text-red-500" : "text-gray-400"}`}
          >
            {content.length} / {MAX}
          </span>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="h-8 px-4 rounded-lg border border-gray-200 text-xs font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => onSave(content)}
              disabled={!content.trim() || content === tweet?.content}
              className="h-8 px-4 rounded-lg bg-red-600 text-white text-xs font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditTweetModal;
