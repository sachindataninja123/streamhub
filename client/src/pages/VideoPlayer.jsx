import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ThumbsUp, Share2, Bell, Heart, Tv } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getVideoById } from "../services/Video.service";
import { setCurrentVideo } from "../store/slices/videoSlice";
import SuggestedVideoCard from "../components/SuggestedVideoCard";
import { Link } from "react-router-dom";
import { toggleVideoLike } from "../services/Like.service";
import { toggleSubscription } from "../services/subscription.service";
import { addComment } from "../services/comments.service";
import { addCommentSuccess } from "../store/slices/commentSlice";

const VideoPlayer = () => {
  const { videoId } = useParams();
  const dispatch = useDispatch();
  const { currentVideo, videos } = useSelector((state) => state.video);

  const [showFullDesc, setShowFullDesc] = useState(false);

  const [comment, setComment] = useState("");

  const { user } = useSelector((state) => state.auth);

  const isOwnChannel = currentVideo?.owner?._id === user?._id;

  useEffect(() => {
    const fetchVideo = async () => {
      const res = await getVideoById(videoId);
      dispatch(setCurrentVideo(res.data.video));
    };
    fetchVideo();

    // clear video on unmount
    return () => dispatch(setCurrentVideo(null));
  }, [videoId]);

  if (!currentVideo) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-black rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading video...</p>
        </div>
      </div>
    );
  }

  const handleLike = async () => {
    try {
      await toggleVideoLike(currentVideo._id);

      dispatch(
        setCurrentVideo({
          ...currentVideo,
          isLiked: !currentVideo.isLiked,
          likesCount: currentVideo.isLiked
            ? currentVideo.likesCount - 1
            : currentVideo.likesCount + 1,
        }),
      );
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubscribe = async () => {
    try {
      const res = await toggleSubscription(currentVideo.owner._id);

      dispatch(
        setCurrentVideo({
          ...currentVideo,
          owner: {
            ...currentVideo.owner,
            isSubscribed: res.data.isSubscribed,
            subscribersCount: res.data.subscribersCount,
          },
        }),
      );
    } catch (error) {
      console.log("Handle subscribe error: ", error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!comment.trim()) return;

    try {
      const res = await addComment(currentVideo._id, comment);

      console.log(res.data);

      dispatch(addCommentSuccess(res.data));
      setComment("")
    } catch (error) {
      console.log("Handle comment error:", error);
    }
  };

  const suggestedVideos = videos.filter((v) => v._id !== currentVideo._id);

  return (
    <div className="px-4 md:px-6 py-6 max-w-screen-2xl mx-auto">
      <div className="flex flex-col xl:flex-row gap-6">
        {/* ── Left column ── */}
        <div className="flex-1 min-w-0">
          {/* Video player */}
          <div className="w-full rounded-xl overflow-hidden bg-black aspect-video">
            <video
              controls
              autoPlay
              className="w-full h-full"
              src={currentVideo.videoFile?.url}
            />
          </div>

          {/* Title */}
          <h1 className="text-xl font-semibold mt-4 leading-snug">
            {currentVideo.title}
          </h1>

          {/* Owner row */}
          <div className="flex flex-wrap justify-between items-center mt-4 pb-4 border-b border-gray-200 gap-3">
            <div className="flex items-center gap-3">
              <Link to={`/channel/${currentVideo.owner.username}`}>
                <img
                  src={currentVideo.owner?.avatar?.url}
                  alt={currentVideo.owner?.username}
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
              </Link>
              <div>
                <Link to={`/channel/${currentVideo.owner.username}`}>
                  <p className="font-semibold text-sm">
                    {currentVideo.owner?.username}
                  </p>
                </Link>
                <p className="text-xs text-gray-500">
                  {currentVideo.owner?.subscribersCount ?? 0} subscribers
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 px-5 py-2 rounded-full transition ${
                  currentVideo.isLiked
                    ? "bg-red-100 text-red-600"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                <Heart
                  size={20}
                  fill={currentVideo.isLiked ? "currentColor" : "none"}
                />

                {currentVideo.likesCount}
              </button>
              <button className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 transition-colors px-4 py-2 rounded-full text-sm font-medium">
                <Share2 size={16} />
                Share
              </button>

              {isOwnChannel ? (
                <Link
                  to={user ? `/channel/${user.username}` : "/login"}
                  className="px-5 py-2 rounded-full bg-gray-300 hover:bg-gray-400 font-medium flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Tv size={16} />
                  View Channel
                </Link>
              ) : (
                <button
                  onClick={handleSubscribe}
                  className={`px-5 py-2 rounded-full flex items-center justify-center gap-1 font-medium transition cursor-pointer ${
                    currentVideo.owner.isSubscribed
                      ? "bg-gray-200 text-black hover:bg-gray-300"
                      : "bg-red-600 text-white hover:bg-red-700"
                  }`}
                >
                  <Bell size={18} />
                  {currentVideo.owner.isSubscribed
                    ? "UnSubscribe"
                    : "Subscribe"}
                </button>
              )}
            </div>
          </div>

          {/* Description box */}
          <div className="mt-4 bg-gray-100 rounded-xl p-4">
            <div className="flex gap-4 text-sm font-medium mb-2">
              <span>{currentVideo.views?.toLocaleString()} views</span>
              <span>
                {new Date(currentVideo.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
            <p
              className={`text-sm text-gray-700 whitespace-pre-wrap leading-relaxed ${
                !showFullDesc ? "line-clamp-3" : ""
              }`}
            >
              {currentVideo.description}
            </p>
            <button
              onClick={() => setShowFullDesc(!showFullDesc)}
              className="text-sm font-semibold mt-2 hover:underline"
            >
              {showFullDesc ? "Show less" : "Show more"}
            </button>
          </div>

          {/* Comments */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-4">
              {currentVideo.commentsCount ?? 0} Comments
            </h2>

            {/* Comment input */}
            <form onSubmit={handleAddComment}>
              <div className="flex gap-3 mb-6">
                <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-200 shrink-0">
                  <img
                    className="w-full h-full object-cover"
                    src={user?.avatar?.url}
                    alt=""
                  />{" "}
                </div>
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 border-b border-gray-300 focus:border-black outline-none bg-transparent text-sm pb-1 transition-colors"
                />

                <button
                  type="submit"
                  className="bg-gray-200 px-4 rounded-full cursor-pointer hover:bg-gray-300"
                >
                  Create
                </button>
              </div>
            </form>

            <p className="text-gray-400 text-sm">
              Comments feature coming soon...
            </p>
          </div>
        </div>

        {/* ── Right column ── */}
        <div className="xl:w-90 shrink-0">
          <h2 className="text-base font-semibold mb-4">Suggested videos</h2>
          {suggestedVideos.length === 0 ? (
            <p className="text-sm text-gray-400">No suggestions available</p>
          ) : (
            <div className="flex flex-col gap-3">
              {suggestedVideos.map((video) => (
                <SuggestedVideoCard key={video._id} video={video} horizontal />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
