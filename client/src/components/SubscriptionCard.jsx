import { Link } from "react-router-dom";

const SubscriptionCard = ({ channel, latestVideo }) => {
  return (
    <div className="flex justify-between items-center bg-gray-200 rounded-xl shadow p-3">

      <div className="flex gap-4 items-center">
        <img
          src={channel.avatar.url}
          alt={channel.username}
          className="w-16 h-16 rounded-full object-cover"
        />

        <div>
          <Link
            to={`/channel/${channel.username}`}
            className="font-semibold text-lg hover:text-red-600"
          >
            {channel.username}
          </Link>

          {latestVideo ? (
            <>
              <p className="text-gray-600 mt-2 text-sm">
                Latest Video
              </p>

              <p className="font-medium text-gray-500">
                {latestVideo.title}
              </p>
            </>
          ) : (
            <p className="text-gray-500 mt-2">
              No videos uploaded.
            </p>
          )}
        </div>
      </div>

      {latestVideo && (
        <Link to={`/watch/${latestVideo._id}`}>
          <img
            src={latestVideo.thumbnail.url}
            alt=""
            className="w-45 rounded-lg object-cover aspect-video"
          />
        </Link>
      )}
    </div>
  );
};

export default SubscriptionCard;