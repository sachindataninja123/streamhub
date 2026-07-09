// import { Link } from "react-router-dom";
// import { MoreVertical } from "lucide-react";
// import { useState, useRef, useEffect } from "react";
// import { openAddToPlaylistModal } from "../store/slices/playlistSlice";
// import { useDispatch } from "react-redux";

// const VideoCard = ({ video }) => {
//   const [showMenu, setShowMenu] = useState(false);
//   const menuRef = useRef(null);
//   const dispatch = useDispatch();

//   useEffect(() => {
//     const handleOutsideClick = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setShowMenu(false);
//       }
//     };

//     document.addEventListener("mousedown", handleOutsideClick);

//     return () => document.removeEventListener("mousedown", handleOutsideClick);
//   }, []);

//   const timeAgo = (date) => {
//     const now = new Date();
//     const created = new Date(date);

//     const seconds = Math.floor((now - created) / 1000);

//     if (seconds < 60) return "Just now";

//     const minutes = Math.floor(seconds / 60);
//     if (minutes < 60) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;

//     const hours = Math.floor(minutes / 60);
//     if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;

//     const days = Math.floor(hours / 24);
//     if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;

//     const months = Math.floor(days / 30);
//     if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;

//     const years = Math.floor(months / 12);
//     return `${years} year${years > 1 ? "s" : ""} ago`;
//   };

//   return (
//     <Link to={`/watch/${video?._id}`} className="group block">
//       {/* Thumbnail */}
//       <div className="relative overflow-hidden rounded-xl">
//         <img
//           src={video?.thumbnail?.url}
//           alt={video?.title}
//           className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
//         />

//         <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs text-white">
//           {video?.duration}
//         </span>
//       </div>

//       {/* Details */}
//       <div className="flex gap-3 mt-3">
//         <img
//           src={video?.owner?.avatar?.url}
//           alt={video?.owner?.username}
//           className="w-10 h-10 rounded-full object-cover"
//         />

//         <div className="flex-1">
//           <div className="flex justify-between items-start">
//             <h2 className="font-semibold text-gray-900 line-clamp-2 pr-2">
//               {video?.title}
//             </h2>

//             {/* Three Dot Menu */}
//             <div
//               className="relative text-black "
//               ref={menuRef}
//               onClick={(e) => e.preventDefault()}
//             >
//               <button
//                 onClick={() => setShowMenu(!showMenu)}
//                 className="p-1 rounded-full hover:bg-gray-100 cursor-pointer"
//               >
//                 <MoreVertical size={18} />
//               </button>

//               {showMenu && (
//                 <div className="absolute right-0 top-8 w-52 bg-white rounded-xl shadow-lg border py-2 z-50">
//                   <button
//                     onClick={() => dispatch(openAddToPlaylistModal(video._id))}
//                     className="w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                   >
//                     Add to Playlist
//                   </button>

//                   <button className="w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                     Share
//                   </button>

//                   <button className="w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                     Save for Later
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           <p className="text-sm text-gray-600 mt-1">{video?.owner?.username}</p>

//           <p className="text-sm text-gray-500">
//             {video?.views} views • {timeAgo(video?.createdAt)}
//           </p>
//         </div>
//       </div>
//     </Link>
//   );
// };

// export default VideoCard;

import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { MoreVertical, ListPlus, Share2, Bookmark } from "lucide-react";
import { useDispatch } from "react-redux";
import { openAddToPlaylistModal } from "../store/slices/playlistSlice";

const timeAgo = (date) => {
  const diff = Math.floor((Date.now() - new Date(date)) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`;
  if (diff < 31536000) return `${Math.floor(diff / 2592000)}mo ago`;
  return `${Math.floor(diff / 31536000)}y ago`;
};

const VideoCard = ({ video }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setShowMenu(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="group">
      {/* Thumbnail */}
      <Link to={`/watch/${video?._id}`} className="block">
        <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
          <img
            src={video?.thumbnail?.url}
            alt={video?.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
            {video?.duration}
          </span>
        </div>
      </Link>

      {/* Details */}
      <div className="flex gap-2.5 mt-3">
        {/* Avatar */}
        <Link
          to={`/channel/${video?.owner?.username}`}
          className="shrink-0"
        >
          {video?.owner?.avatar?.url ? (
            <img
              src={video.owner.avatar.url}
              alt=""
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-xs font-semibold">
              {video?.owner?.username?.[0]?.toUpperCase()}
            </div>
          )}
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1">
            <Link to={`/watch/${video?._id}`}>
              <h3 className="text-sm font-medium text-gray-900 line-clamp-2 leading-snug">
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
                className="w-8 h-8 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
              >
                <MoreVertical size={20} />
              </button>

              {showMenu && (
                <div className="absolute right-0 top-8 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-50">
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
                      icon: <Share2 size={15} />,
                      label: "Share",
                      action: () => setShowMenu(false),
                    },
                    {
                      icon: <Bookmark size={15} />,
                      label: "Save for later",
                      action: () => setShowMenu(false),
                    },
                  ].map(({ icon, label, action }) => (
                    <button
                      key={label}
                      onClick={action}
                      className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-gray-400">{icon}</span> {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <Link to={`/channel/${video?.owner?.username}`}>
            <p className="text-xs text-gray-500 mt-1 hover:text-gray-700">
              {video?.owner?.username}
            </p>
          </Link>
          <p className="text-xs text-gray-400">
            {video?.views?.toLocaleString()} views · {timeAgo(video?.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
