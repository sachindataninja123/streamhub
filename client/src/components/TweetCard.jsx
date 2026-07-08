import { useEffect, useState } from "react";
import { Pencil, ThumbsUp, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { toggleTweetLike } from "../services/Like.service";
import { deleteTweet } from "../services/tweet.service";

import { updateTweet as updateTweetApi } from "../services/tweet.service";
import { updateTweet as updateTweetRedux } from "../store/slices/tweetSlice";

import { removeTweet } from "../store/slices/tweetSlice";
import DeleteTweetModal from "./DeleteTweetModel";
import EditTweetModal from "./EditTweetModel";

const formatTime = (date) => {
  const now = new Date();
  const diff = Math.floor((now - new Date(date)) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 172800) return "Yesterday";
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

const TweetCard = ({ tweet }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [showDelete, setShowDelete] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [tweetData, setTweetData] = useState(tweet);
  const isOwner = user?._id === tweetData.owner?._id;

  console.log("Single tweet data",tweetData)

  // useEffect(() => {
  //   setTweetData(tweet);
  // }, [tweet]);

  const handleLike = async () => {
    try {
      const res = await toggleTweetLike(tweetData._id);

      const updatedTweet = {
        ...tweetData,
        isLiked: res.data.isLiked,
        likesCount: res.data.likesCount,
      };

      setTweetData(updatedTweet);

      dispatch(updateTweetRedux(updatedTweet));
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTweet(tweetData._id);

      dispatch(removeTweet(tweetData._id));

      setShowDelete(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async (content) => {
    try {
      const updatedTweet = await updateTweetApi(tweetData._id, {
        content,
      });

      setTweetData(updatedTweet);

      dispatch(updateTweetRedux(updatedTweet));

      setShowEdit(false);
    } catch (error) {
      console.log("Edit tweet error:", error);
    }
  };

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex gap-2.5 items-center">
            <Link to={`/channel/${tweetData.owner?.username}`}>
              {tweetData.owner?.avatar?.url ? (
                <img
                  src={tweetData.owner.avatar.url}
                  alt={tweetData.owner.username}
                  className="w-9 h-9 rounded-full object-cover"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-sm font-semibold">
                  {tweetData.owner?.username?.[0]?.toUpperCase()}
                </div>
              )}
            </Link>
            <div>
              <Link
                to={`/channel/${tweetData.owner?.username}`}
                className="text-sm font-medium hover:text-red-600 transition-colors"
              >
                {tweetData.owner?.username}
              </Link>
              <p className="text-xs text-gray-400 mt-0.5">
                {formatTime(tweetData.createdAt)}
              </p>
            </div>
          </div>

          {/* Edit/Delete — only for owner */}
          {isOwner && (
            <div className="flex gap-1">
              <button
                onClick={() => setShowEdit(true)}
                className="w-8 h-8 rounded-full flex items-center cursor-pointer  justify-center text-blue-500 hover:bg-blue-50 transition-colors"
              >
                <Pencil size={15} />
              </button>
              <button
                onClick={() => setShowDelete(true)}
                className="w-8 h-8 rounded-full flex items-center cursor-pointer  justify-center text-red-500 hover:bg-red-50 transition-colors"
              >
                <Trash2 size={15} />
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <p className="mt-3 text-sm leading-relaxed text-gray-800 whitespace-pre-wrap">
          {tweetData.content}
        </p>

        {/* Footer */}
        <div className="flex items-center mt-3 pt-3 border-t border-gray-100">
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 h-7 px-3 rounded-full text-xs font-medium border transition-all cursor-pointer 
              ${
                tweetData.isLiked
                  ? "bg-red-50 text-red-600 border-red-200"
                  : "bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100"
              }`}
          >
            <ThumbsUp
              size={13}
              fill={tweetData.isLiked ? "currentColor" : "none"}
            />
            {tweetData.likesCount}
          </button>
          <span className="ml-auto text-xs text-gray-400">
            {new Date(tweetData.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      </div>

      <DeleteTweetModal
        open={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDelete}
      />
      <EditTweetModal
        open={showEdit}
        tweet={tweetData}
        onClose={() => setShowEdit(false)}
        onSave={handleUpdate}
      />
    </>
  );
};

export default TweetCard;
