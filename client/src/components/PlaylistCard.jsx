// import { PlaySquare } from "lucide-react";
// import { Link } from "react-router-dom";

// const PlaylistCard = ({ playlist }) => {
//   return (
//     <Link to={`/playlist/${playlist._id}`} className="group">
//       <div className="aspect-video rounded-xl overflow-hidden bg-gray-200">
//         {playlist?.thumbnail?.url ? (
//           <img
//             src={playlist.thumbnail.url}
//             alt={playlist.name}
//             className="w-full h-full object-cover"
//           />
//         ) : (
//           <div className="flex justify-center items-center h-full text-gray-500">
//             <PlaySquare size={30} />
//           </div>
//         )}
//       </div>

//       <div className="mt-3">
//         <h2 className="font-semibold">{playlist.name}</h2>

//         <p className="text-sm text-gray-500">{playlist.totalVideos} Videos</p>

//         <p className="text-sm text-gray-500">{playlist.totalViews} Views</p>
//       </div>
//     </Link>
//   );
// };

// export default PlaylistCard;


import { Link } from "react-router-dom";
import { PlaySquare, Play } from "lucide-react";

const PlaylistCard = ({ playlist }) => {
  return (
    <Link to={`/playlist/${playlist._id}`} className="group block">
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
        {playlist?.thumbnail?.url ? (
          <img
            src={playlist.thumbnail.url}
            alt={playlist.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <PlaySquare size={28} className="text-gray-400" />
          </div>
        )}

        {/* Video count overlay */}
        <div className="absolute inset-y-0 right-0 w-1/3 bg-black/70 flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Play size={18} className="text-white" fill="white" />
          <span className="text-white text-xs font-medium">Play all</span>
        </div>

        <span className="absolute bottom-2 left-2 bg-black/75 text-white text-xs font-medium px-2 py-0.5 rounded flex items-center gap-1">
          <PlaySquare size={11} /> {playlist.totalVideos} videos
        </span>
      </div>

      {/* Info */}
      <div className="mt-2.5">
        <h3 className="text-sm font-medium text-gray-900 truncate group-hover:text-red-600 transition-colors">
          {playlist.name}
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">
          {playlist.totalVideos} videos · {playlist.totalViews?.toLocaleString()} views
        </p>
      </div>
    </Link>
  );
};

export default PlaylistCard;