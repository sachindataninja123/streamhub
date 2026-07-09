import { PlaySquare } from "lucide-react";
import { Link } from "react-router-dom";

const PlaylistCard = ({ playlist }) => {
  return (
    <Link to={`/playlist/${playlist._id}`} className="group">
      <div className="aspect-video rounded-xl overflow-hidden bg-gray-200">
        {playlist?.thumbnail?.url ? (
          <img
            src={playlist.thumbnail.url}
            alt={playlist.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex justify-center items-center h-full text-gray-500">
            <PlaySquare size={30} />
          </div>
        )}
      </div>

      <div className="mt-3">
        <h2 className="font-semibold">{playlist.name}</h2>

        <p className="text-sm text-gray-500">{playlist.totalVideos} Videos</p>

        <p className="text-sm text-gray-500">{playlist.totalViews} Views</p>
      </div>
    </Link>
  );
};

export default PlaylistCard;
