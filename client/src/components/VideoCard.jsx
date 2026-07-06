import { Link } from "react-router-dom";

const VideoCard = ({ video }) => {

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
    <Link to={`/watch/${video?._id}`} className="group">
      {/* Thumbnail */}
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={video?.thumbnail.url}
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
          src={video?.owner.avatar.url}
          alt={video?.owner.username}
          className="w-10 h-10 rounded-full object-cover"
        />

        <div className="flex-1">
          <h2 className="font-semibold text-gray-900 line-clamp-2">
            {video?.title}
          </h2>

          <p className="text-sm text-gray-600 mt-1">{video?.owner.username}</p>

          <p className="text-sm text-gray-500">
            {video?.views} views • {timeAgo(video?.createdAt)}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
