import { useState } from "react";
import { X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { createTweet } from "../services/tweet.service";
import {
  closeCreateModal,
  addTweet,
} from "../store/slices/tweetSlice";

const CreateTweetModal = () => {
  const dispatch = useDispatch();

  const { isCreateModalOpen } = useSelector(
    (state) => state.tweet
  );

  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isCreateModalOpen) return null;

  const handleClose = () => {
    setContent("");
    dispatch(closeCreateModal());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      return alert("Please write something.");
    }

    try {
      setLoading(true);

      const res = await createTweet({
        content,
      });

      dispatch(addTweet(res.data));

      handleClose();
    } catch (error) {
      console.log(error);
      alert("Failed to create post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl w-full max-w-lg"
      >
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-xl font-semibold">
            Create Community Post
          </h2>

          <button onClick={handleClose}>
            <X />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          <textarea
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full border rounded-lg p-4 resize-none outline-none"
          />

          <div className="flex justify-end gap-3 mt-5">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2 rounded-lg border"
            >
              Cancel
            </button>

            <button
              disabled={loading}
              className="bg-red-600 text-white px-6 py-2 rounded-lg"
            >
              {loading ? "Posting..." : "Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTweetModal;