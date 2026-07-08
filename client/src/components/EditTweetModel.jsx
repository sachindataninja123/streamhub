import { useState, useEffect } from "react";

const EditTweetModal = ({ open, tweet, onClose, onSave }) => {
  const [content, setContent] = useState("");

  useEffect(() => {
    if (tweet) {
      setContent(tweet.content);
    }
  }, [tweet]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl w-[500px] p-6"
      >
        <h2 className="text-2xl font-semibold mb-5">
          Edit Community Post
        </h2>

        <textarea
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border rounded-lg p-4 resize-none"
        />

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="border px-5 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={() => onSave(content)}
            className="bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTweetModal;