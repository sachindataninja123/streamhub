import { useState } from "react";
import { Heart, Pencil, Trash2 } from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { toggleTweetLike } from "../services/Like.service";
import { deleteTweet } from "../services/tweet.service";

const TweetCard = ({ tweet, setTweets }) => {
  const { user } = useSelector((state) => state.auth);

  const [tweetData, setTweetData] = useState(tweet);

  console.log(tweetData)

  const handleLike = async () => {
    try {
      const res = await toggleTweetLike(tweetData._id);

      setTweetData((prev) => ({
        ...prev,
        isLiked: res.data.isLiked,
        likesCount: res.data.likesCount,
      }));
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Delete this community post?");

    if (!confirmDelete) return;

    try {
      await deleteTweet(tweetData._id);

      setTweets((prev) => prev.filter((item) => item._id !== tweetData._id));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white rounded-xl border shadow-sm p-5">
      {/* Header */}
      <div className="flex justify-between">
        <div className="flex gap-3">
          <Link to={`/channel/${tweetData?.owner?.username}`}>
            <img
              src={tweetData?.owner?.avatar?.url}
              alt={tweetData?.owner?.username}
              className="w-12 h-12 rounded-full object-cover"
            />
          </Link>

          <div>
            <Link
              to={`/channel/${tweetData?.owner?.username}`}
              className="font-semibold hover:text-red-600"
            >
              {tweetData?.owner?.username}
            </Link>

            <p className="text-sm text-gray-500">
              {new Date(tweetData?.createdAt).toLocaleString()}
            </p>
          </div>
        </div>

        {user?._id === tweetData?.owner?._id && (
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Pencil size={18} />
            </button>

            <button
              onClick={handleDelete}
              className="p-2 rounded-full hover:bg-red-100 text-red-600"
            >
              <Trash2 size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <p className="mt-5 whitespace-pre-wrap leading-7 text-gray-800">
        {tweetData.content}
      </p>

      {/* Footer */}
      <div className="mt-5 flex items-center">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${
            tweetData.isLiked
              ? "bg-red-100 text-red-600"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          <Heart size={18} fill={tweetData.isLiked ? "currentColor" : "none"} />

          {tweetData?.likesCount}
        </button>
      </div>
    </div>
  );
};

export default TweetCard;
