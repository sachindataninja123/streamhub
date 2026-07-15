import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MoreVertical,
  ListPlus,
  Share2,
  Bookmark,
  BookmarkCheck,
  X
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { openAddToPlaylistModal } from "../store/slices/playlistSlice";
import {
  addSavedVideo,
  removeSavedVideo,
} from "../store/slices/watchLaterSlice";
import { toggleSavedForLater } from "../services/watchLater.service";

const timeAgo = (date) => {
  const diff = Math.floor((Date.now() - new Date(date)) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`;
  if (diff < 31536000) return `${Math.floor(diff / 2592000)}mo ago`;
  return `${Math.floor(diff / 31536000)}y ago`;
};

const VideoCard = ({ video, onRemove }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);
  const dispatch = useDispatch();

  const { savedIds } = useSelector((state) => state.watchLater);
  const isSaved = savedIds?.includes(video._id);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setShowMenu(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleShare = async () => {
    const url = `${window.location.origin}/watch/${video._id}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: video.title,
          text: `Watch "${video.title}" on StreamHub`,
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
    // optimistic update
    if (isSaved) {
      dispatch(removeSavedVideo(video._id));
    } else {
      dispatch(addSavedVideo(video));
    }

    const res = await toggleSavedForLater(video._id);

    // reconcile in case the optimistic update was wrong
    if (res && res.data.saved !== !isSaved) {
      if (res.data.saved) {
        dispatch(addSavedVideo(video));
      } else {
        dispatch(removeSavedVideo(video._id));
      }
    }
  };

  return (
    <div className="group">
      {/* Thumbnail */}
      <Link to={`/watch/${video?._id}`} className="block">
        <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100 ring-1 ring-black/5">
          {video?.thumbnail?.url ? (
            <img
              src={video.thumbnail.url}
              alt={video?.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full animate-pulse bg-gray-200" />
          )}
          {video?.duration && (
            <span className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-sm text-white text-xs font-medium px-1.5 py-0.5 rounded">
              {video.duration}
            </span>
          )}
          {/* Remove from history — only shows when onRemove is passed */}
          {onRemove && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onRemove(video._id);
              }}
              aria-label="Remove from history"
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </Link>

      {/* Details */}
      <div className="flex gap-2.5 mt-3">
        {/* Avatar */}
        <Link to={`/channel/${video?.owner?.username}`} className="shrink-0">
          {video?.owner?.avatar?.url ? (
            <img
              src={video.owner.avatar.url}
              alt=""
              className="w-9 h-9 rounded-full object-cover ring-1 ring-black/5"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-xs font-semibold">
              {video?.owner?.username?.[0]?.toUpperCase()}
            </div>
          )}
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1">
            <Link to={`/watch/${video?._id}`} className="min-w-0">
              <h3 className="text-sm font-medium text-gray-900 line-clamp-2 leading-snug group-hover:text-gray-700 transition-colors">
                {video?.title}
              </h3>
            </Link>

            {/* 3-dot menu */}
            <div className="relative shrink-0" ref={menuRef}>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setShowMenu((p) => !p);
                }}
                aria-label="More options"
                className="w-8 h-8 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-100 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all cursor-pointer"
              >
                <MoreVertical size={18} />
              </button>

              {showMenu && (
                <div className="absolute right-0 top-9 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-50 animate-in fade-in zoom-in-95 duration-100 cursor-pointer">
                  {[
                    {
                      icon: <ListPlus size={15} />,
                      label: "Add to playlist",
                      action: () => {
                        dispatch(openAddToPlaylistModal(video._id));
                        setShowMenu(false);
                      },
                    },
                    {
                      icon: <Share2 size={18} />,
                      label: "Share",
                      action: () => {
                        handleShare();
                        setShowMenu(false);
                      },
                    },
                    {
                      icon: isSaved ? (
                        <BookmarkCheck size={18} className="text-red-600" />
                      ) : (
                        <Bookmark size={18} />
                      ),
                      label: isSaved ? "Saved" : "Save for later",
                      action: () => {
                        handleToggleSave();
                        setShowMenu(false);
                      },
                    },
                  ].map(({ icon, label, action }) => (
                    <button
                      key={label}
                      onClick={(e) => {
                        e.preventDefault();
                        action();
                      }}
                      className="flex items-center gap-2.5 w-full px-3 py-2 text-base text-gray-700 hover:bg-gray-200 cursor-pointer transition-colors"
                    >
                      <span className="text-gray-400">{icon}</span> {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <Link to={`/channel/${video?.owner?.username}`}>
            <p className="text-xs text-gray-500 mt-1 hover:text-gray-700 truncate">
              {video?.owner?.username}
            </p>
          </Link>
          <p className="text-xs text-gray-400">
            {video?.views?.toLocaleString() ?? 0} views ·{" "}
            {timeAgo(video?.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
