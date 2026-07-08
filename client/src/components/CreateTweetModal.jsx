import { useState } from "react";
import { X, Globe, Smile, ImageIcon, Link2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { createTweet } from "../services/tweet.service";
import { closeCreateModal, addTweet } from "../store/slices/tweetSlice";

const MAX = 500;

const CreateTweetModal = () => {
  const dispatch = useDispatch();
  const { isCreateModalOpen } = useSelector((state) => state.tweet);
  const { user } = useSelector((state) => state.auth);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isCreateModalOpen) return null;

  const charsLeft = MAX - content.length;
  const pct = content.length / MAX;
  const circumference = 69.1;
  const offset = circumference - pct * circumference;

  const handleClose = () => {
    setContent("");
    dispatch(closeCreateModal());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    try {
      setLoading(true);
      const res = await createTweet({ content });
      dispatch(addTweet(res.data));
      handleClose();
    } catch (error) {
      console.error(error);
      alert("Failed to create post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold">Create community post</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit}>
          <div className="px-5 pt-4 pb-2">

            {/* User row */}
            <div className="flex gap-2.5 items-center mb-3">
              {user?.avatar?.url ? (
                <img
                  src={user.avatar.url}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-semibold flex-shrink-0">
                  {user?.username?.[0]?.toUpperCase()}
                </div>
              )}
              <div>
                <p className="text-sm font-medium">{user?.username}</p>
                <span className="inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-100 border border-gray-200 rounded-full px-2 py-0.5 mt-0.5">
                  <Globe size={10} /> Public
                </span>
              </div>
            </div>

            {/* Textarea */}
            <textarea
              autoFocus
              rows={5}
              value={content}
              maxLength={MAX}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full resize-none outline-none text-sm leading-relaxed text-gray-800 placeholder:text-gray-400"
            />

            <div className="h-px bg-gray-100 my-3" />

            
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">

            {/* Char ring */}
            <div className="flex items-center gap-2">
              <div className="relative w-7 h-7">
                <svg viewBox="0 0 24 24" width="28" height="28" className="-rotate-90">
                  <circle cx="12" cy="12" r="11" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                  <circle
                    cx="12" cy="12" r="11"
                    fill="none"
                    stroke={charsLeft < 20 ? "#e60023" : charsLeft < 50 ? "#f59e0b" : "#e60023"}
                    strokeWidth="3"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    className="transition-all duration-200"
                  />
                </svg>
              </div>
              <span className={`text-xs ${charsLeft < 20 ? "text-red-500" : "text-gray-400"}`}>
                {charsLeft} left
              </span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleClose}
                className="h-8 px-4 rounded-lg border border-gray-200 text-xs font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!content.trim() || loading || content.length > MAX}
                className="h-8 px-5 rounded-lg bg-red-600 text-white text-xs font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Posting..." : "Post"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTweetModal;