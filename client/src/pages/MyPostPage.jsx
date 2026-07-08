import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Pencil, Trash2, ThumbsUp, Plus, FileText } from "lucide-react";
import { getUserTweets } from "../services/tweet.service";
import { openCreateModal, setTweets } from "../store/slices/tweetSlice";
import EditTweetModal from "../components/EditTweetModel";
import DeleteTweetModal from "../components/DeleteTweetModel";
import TweetCard from "../components/TweetCard";

const formatTime = (date) => {
  const diff = Math.floor((Date.now() - new Date(date)) / 1000);
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 172800) return "Yesterday";
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const TABS = ["All posts", "Most liked", "Recent"];

const MyPostsPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const { tweets } = useSelector((state) => state.tweet);

  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All posts");

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getUserTweets(user._id);
        console.log(res.data)
        dispatch(setTweets(res.data));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user?._id) fetch();
  }, [user]);

  const sortedTweets = [...tweets].sort((a, b) => {
    if (activeTab === "Most liked") return b.likesCount - a.likesCount;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const totalLikes = tweets.reduce((acc, t) => acc + (t.likesCount ?? 0), 0);
  const thisMonth = tweets.filter(
    (t) => new Date(t.createdAt).getMonth() === new Date().getMonth(),
  ).length;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-semibold">My Posts</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            All your community posts in one place
          </p>
        </div>
        <button
          onClick={() => dispatch(openCreateModal())}
          className="flex items-center gap-1.5 h-9 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus size={15} /> New post
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Total posts", value: tweets.length },
          { label: "Total likes", value: totalLikes },
          { label: "This month", value: thisMonth },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="bg-white border border-gray-200 rounded-xl p-4"
          >
            <p className="text-2xl font-semibold">{value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-4">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 h-8 rounded-md text-xs font-medium transition-all
              ${
                activeTab === tab
                  ? "bg-white text-gray-900 border border-gray-200 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Feed */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-gray-200 border-t-red-600 rounded-full animate-spin" />
        </div>
      ) : tweets.length === 0 ? (
        <div className="text-center py-20">
          <FileText size={40} className="mx-auto text-gray-200 mb-3" />
          <p className="font-medium text-gray-400">No posts yet</p>
          <p className="text-sm text-gray-400 mt-1">
            Share your first thought with the community
          </p>
          <button
            onClick={() => dispatch(openCreateModal())}
            className="mt-4 h-9 px-5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Create your first post
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {sortedTweets.map((tweet) => (
            <TweetCard key={tweet._id} tweet={tweet} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPostsPage;
