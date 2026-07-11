import { Link } from "react-router-dom";

const SubscriptionCard = ({ channel, latestVideo }) => {
  return (
    <div className="flex justify-between items-center gap-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-gray-300 transition-all p-4">
      {/* Channel info */}
      <div className="flex gap-4 items-center min-w-0">
        <Link to={`/channel/${channel?.username}`} className="shrink-0">
          {channel?.avatar?.url ? (
            <img
              src={channel.avatar.url}
              alt={channel?.username}
              className="w-14 h-14 rounded-full object-cover ring-1 ring-black/5"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-semibold text-lg">
              {channel?.username?.[0]?.toUpperCase()}
            </div>
          )}
        </Link>

        <div className="min-w-0">
          <Link
            to={`/channel/${channel?.username}`}
            className="font-semibold text-base text-gray-900 hover:text-red-600 transition-colors truncate block"
          >
            {channel?.username}
          </Link>

          {latestVideo ? (
            <div className="mt-1">
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Latest video
              </p>
              <p className="text-sm text-gray-600 truncate mt-0.5 max-w-xs">
                {latestVideo.title}
              </p>
            </div>
          ) : (
            <p className="text-sm text-gray-400 mt-1">No videos uploaded yet.</p>
          )}
        </div>
      </div>

      {/* Latest video thumbnail */}
      {latestVideo && (
        <Link
          to={`/watch/${latestVideo._id}`}
          className="shrink-0 group relative w-40 sm:w-48 aspect-video rounded-lg overflow-hidden bg-gray-100"
        >
          {latestVideo?.thumbnail?.url ? (
            <img
              src={latestVideo.thumbnail.url}
              alt={latestVideo.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full animate-pulse bg-gray-200" />
          )}
        </Link>
      )}
    </div>
  );
};

export default SubscriptionCard;