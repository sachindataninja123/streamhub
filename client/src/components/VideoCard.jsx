import { Link } from "react-router-dom";
import { MoreVertical } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { openAddToPlaylistModal } from "../store/slices/playlistSlice";
import { useDispatch } from "react-redux";

const VideoCard = ({ video }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const timeAgo = (date) => {
    const now = new Date();
    const created = new Date(date);

    const seconds = Math.floor((now - created) / 1000);

    if (seconds < 60) return "Just now";

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;

    const days = Math.floor(hours / 24);
    if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;

    const months = Math.floor(days / 30);
    if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;

    const years = Math.floor(months / 12);
    return `${years} year${years > 1 ? "s" : ""} ago`;
  };

  return (
    <Link to={`/watch/${video?._id}`} className="group block">
      {/* Thumbnail */}
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={video?.thumbnail?.url}
          alt={video?.title}
          className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
        />

        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs text-white">
          {video?.duration}
        </span>
      </div>

      {/* Details */}
      <div className="flex gap-3 mt-3">
        <img
          src={video?.owner?.avatar?.url}
          alt={video?.owner?.username}
          className="w-10 h-10 rounded-full object-cover"
        />

        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h2 className="font-semibold text-gray-900 line-clamp-2 pr-2">
              {video?.title}
            </h2>

            {/* Three Dot Menu */}
            <div
              className="relative text-black "
              ref={menuRef}
              onClick={(e) => e.preventDefault()}
            >
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1 rounded-full hover:bg-gray-100 cursor-pointer"
              >
                <MoreVertical size={18} />
              </button>

              {showMenu && (
                <div className="absolute right-0 top-8 w-52 bg-white rounded-xl shadow-lg border py-2 z-50">
                  <button
                    onClick={() => dispatch(openAddToPlaylistModal(video._id))}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    Add to Playlist
                  </button>

                  <button className="w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">
                    Share
                  </button>

                  <button className="w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">
                    Save for Later
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-gray-600 mt-1">{video?.owner?.username}</p>

          <p className="text-sm text-gray-500">
            {video?.views} views • {timeAgo(video?.createdAt)}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
