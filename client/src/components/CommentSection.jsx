import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addCommentSuccess,
  deleteCommentSuccess,
  fetchCommentsFailure,
  fetchCommentsStart,
  fetchCommentsSuccess,
  toggleCommentLikeSuccess,
  updateCommentSuccess,
} from "../store/slices/commentSlice";
import {
  addComment,
  deleteComment,
  getVideoComments,
  updateComment,
} from "../services/comments.service";
import { Trash2, Pencil, ThumbsUp } from "lucide-react";
import { toggleCommentLike } from "../services/Like.service";

const CommentSection = ({ videoId }) => {
  const dispatch = useDispatch();

  const { comments, loading } = useSelector((state) => state.comment);

  const user = useSelector((state) => state.auth.user);

  const [comment, setComment] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [showActions, setShowActions] = useState(false);

  const fetchComments = async () => {
    try {
      dispatch(fetchCommentsStart());

      const res = await getVideoComments(videoId);

      dispatch(fetchCommentsSuccess(res.data));
    } catch (err) {
      dispatch(fetchCommentsFailure(err.message));

      // Clear old comments

      dispatch(
        fetchCommentsSuccess({
          docs: [],
          page: 1,
          totalPages: 1,
          totalDocs: 0,
        }),
      );
    }
  };

  useEffect(() => {
    if (videoId) fetchComments();
  }, [videoId]);

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!comment.trim()) return;

    try {
      const res = await addComment(videoId, comment);

      dispatch(addCommentSuccess(res.data));

      setComment("");
      setShowActions(false);
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = async (id) => {
    if (!editText.trim()) return;

    try {
      const res = await updateComment(id, editText);

      dispatch(updateCommentSuccess(res.data));

      setEditingId(null);
      setEditText("");
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteComment(id);

      dispatch(deleteCommentSuccess(id));
    } catch (err) {
      console.log(err);
    }
  };

  const handleCommentLike = async (comment) => {
    try {
      await toggleCommentLike(comment._id);

      dispatch(toggleCommentLikeSuccess(comment._id));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold mb-6">{comments.length} Comments</h2>

      {/* Add Comment */}

      <form onSubmit={handleAddComment} className="flex gap-4 mb-8">
        <img
          src={user?.avatar?.url}
          className="w-10 h-10 rounded-full object-cover"
        />

        <div className="flex-1">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onFocus={() => setShowActions(true)}
            placeholder="Add a comment..."
            className="w-full border-b outline-none py-2"
          />

          {showActions && (
            <div className="flex justify-end gap-3 mt-3">
              <button
                type="button"
                onClick={() => {
                  setComment("");
                  setShowActions(false);
                }}
                className="px-4 py-2 rounded-full hover:bg-gray-200 cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={!comment.trim()}
                className="bg-red-600 text-white px-5 py-2 rounded-full disabled:bg-gray-400 cursor-pointer"
              >
                Comment
              </button>
            </div>
          )}
        </div>
      </form>

      {/* Comments */}

      {loading ? (
        <div className="py-8 text-center text-gray-500">
          Loading comments...
        </div>
      ) : comments.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-gray-500 text-lg">No comments yet</p>

          <p className="text-sm text-gray-400 mt-1">
            Be the first to share your thoughts.
          </p>
        </div>
      ) : (
        comments.map((item) => (
          <div key={item._id} className="flex gap-4 mb-7">
            <img
              src={item.owner?.avatar?.url}
              className="w-10 h-10 rounded-full object-cover"
              alt={item.owner?.username}
            />

            <div className="flex flex-1 justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-sm">
                  @{item.owner.username}
                </h3>

                {editingId === item._id ? (
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full border-b border-gray-300 outline-none mt-2 py-1"
                  />
                ) : (
                  <p className="mt-2 wrap-break-word">{item.content}</p>
                )}

                <div className="flex items-center gap-4 mt-3">
                  <button
                    onClick={() => handleCommentLike(item)}
                    className={`flex items-center gap-2 px-3 py-1 rounded-full transition cursor-pointer  ${
                      item.isLiked
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    <ThumbsUp
                      size={15}
                      fill={item.isLiked ? "currentColor" : "none"}
                    />

                    <span>{item.likesCount ?? 0}</span>
                  </button>
                </div>
              </div>
              {/* right side */}
              {user?._id === item.owner._id && (
                <div className="flex items-center gap-2 shrink-0">
                  {editingId === item._id ? (
                    <>
                      <button
                        onClick={() => handleUpdate(item._id)}
                        className="px-4 py-1.5 rounded-full bg-green-600 text-white text-sm font-medium hover:bg-green-700 w-full transition cursor-pointer"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => {
                          setEditingId(null);
                          setEditText("");
                        }}
                        className="px-4 py-1.5 rounded-full bg-gray-200 text-gray-700 text-sm font-medium cursor-pointer hover:bg-gray-300 transition"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditingId(item._id);
                          setEditText(item.content);
                        }}
                        className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-blue-100 text-blue-600 transition-all duration-200 cursor-pointer"
                        title="Edit Comment"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-red-100 text-red-600 transition-all duration-200 cursor-pointer"
                        title="Delete Comment"
                      >
                        <Trash2 size={17} />
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default CommentSection;
