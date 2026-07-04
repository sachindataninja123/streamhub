import { Link } from "react-router-dom";

const SuggestedVideoCard = ({ video }) => {

  const timeAgo = (date) => {
    const now = new Date();
    const created = new Date(date);

    const seconds = Math.floor((now - created) / 1000);

    if (seconds < 60) return "Just now";

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} min${minutes > 1 ? "s" : ""} ago`;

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
    <Link
      to={`/watch/${video._id}`}
      className="flex gap-3 group cursor-pointer"
    >
      {/* Thumbnail */}

      <div className="relative shrink-0">
        <img
          src={video.thumbnail.url}
          alt={video.title}
          className="w-44 aspect-video rounded-xl object-cover group-hover:scale-[1.02] transition"
        />

        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
          {video.duration}
        </span>
      </div>

      {/* Details */}

      <div className="flex-1">
        <h2 className="font-semibold text-[15px] leading-5 line-clamp-2 text-gray-900">
          {video.title}
        </h2>

        <p className="text-sm text-gray-600 mt-1">{video.owner.username}</p>

        <p className="text-sm text-gray-500">{video.views} views</p>

        <p className="text-xs text-gray-400">{timeAgo(video.createdAt)}</p>
      </div>
    </Link>
  );
};

export default SuggestedVideoCard;
