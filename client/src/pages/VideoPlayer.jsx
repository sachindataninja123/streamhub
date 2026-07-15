import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ThumbsUp,
  Share2,
  Bell,
  Heart,
  Tv,
  Save,
  Bookmark,
  Plus,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getVideoById } from "../services/Video.service";
import { setCurrentVideo } from "../store/slices/videoSlice";
import SuggestedVideoCard from "../components/SuggestedVideoCard";
import { Link } from "react-router-dom";
import { toggleVideoLike } from "../services/Like.service";
import { toggleSubscription } from "../services/subscription.service";
import { addComment } from "../services/comments.service";
import { addCommentSuccess } from "../store/slices/commentSlice";
import CommentSection from "../components/CommentSection";
import { toggleSavedForLater } from "../services/watchLater.service";
import {
  addSavedVideo,
  removeSavedVideo,
} from "../store/slices/watchLaterSlice";

const VideoPlayer = () => {
  const { videoId } = useParams();
  const dispatch = useDispatch();
  const { currentVideo, videos } = useSelector((state) => state.video);

  const [showFullDesc, setShowFullDesc] = useState(false);

  const { user } = useSelector((state) => state.auth);

  const { savedIds } = useSelector((state) => state.watchLater);
  const isSaved = savedIds?.includes(currentVideo?._id);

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

  const handleShare = async () => {
    const url = `${window.location.origin}/watch/${currentVideo._id}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: currentVideo.title,
          text: `Watch "${currentVideo.title}" on StreamHub`,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Link copied to clipboard!");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleToggleSave = async () => {
    if (isSaved) {
      dispatch(removeSavedVideo(currentVideo._id));
    } else {
      dispatch(addSavedVideo(currentVideo));
    }

    const res = await toggleSavedForLater(currentVideo._id);

    if (res && res.data.saved !== !isSaved) {
      if (res.data.saved) {
        dispatch(addSavedVideo(currentVideo));
      } else {
        dispatch(removeSavedVideo(currentVideo._id));
      }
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
                className={`flex items-center gap-2 px-5 py-2 rounded-full transition cursor-pointer  ${
                  currentVideo.isLiked
                    ? "bg-red-100 text-red-600"
                    : "bg-gray-100 hover:bg-gray-200 "
                }`}
              >
                <ThumbsUp
                  size={18}
                  fill={currentVideo.isLiked ? "currentColor" : "none"}
                />

                {currentVideo.likesCount}
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 transition-colors px-4 py-2 rounded-full text-sm font-medium cursor-pointer "
              >
                <Share2 size={16} />
                Share
              </button>

              <button
                onClick={handleToggleSave}
                className={`flex items-center gap-1.5 transition-colors px-4 py-2 rounded-full text-sm font-medium cursor-pointer ${
                  isSaved
                    ? "bg-red-100 text-red-600 hover:bg-red-200"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                <Bookmark size={17} fill={isSaved ? "currentColor" : "none"} />
                {isSaved ? "Saved" : "Save"}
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
          <CommentSection videoId={currentVideo?._id} />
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
