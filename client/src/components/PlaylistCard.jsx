import { Link } from "react-router-dom";

const PlaylistCard = ({ playlist }) => {
  return (
    <Link
      to={`/playlist/${playlist._id}`}
      className="group"
    >
      <div className="rounded-xl overflow-hidden bg-gray-200 aspect-video">
        <img
          src={playlist.thumbnail?.url}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
      </div>

      <div className="mt-3">
        <h2 className="font-semibold">
          {playlist.name}
        </h2>

        <p className="text-sm text-gray-500">
          {playlist.totalVideos} Videos
        </p>

        <p className="text-sm text-gray-500">
          {playlist.totalViews} Views
        </p>
      </div>
    </Link>
  );
};

export default PlaylistCard;