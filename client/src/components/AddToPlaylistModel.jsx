// import { useEffect, useState } from "react";
// import { X, Plus, Check } from "lucide-react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   getUserPlaylists,
//   addVideoToPlaylist,
//   removeVideoFromPlaylist,
// } from "../services/playlist.service";

// import {
//   closeAddToPlaylistModal,
//   openAddToPlaylistModal,
//   setPlaylists,
// } from "../store/slices/playlistSlice";

// const AddToPlaylistModal = ({ videoId }) => {
//   const dispatch = useDispatch();

//   const { user } = useSelector((state) => state.auth);
//   const { playlists, isAddToPlaylistOpen, selectedVideoId } = useSelector(
//     (state) => state.playlist,
//   );

//   const [loading, setLoading] = useState(false);

//   const handleClose = () => {
//     dispatch(closeAddToPlaylistModal());
//   };

//   useEffect(() => {
//     if (!isAddToPlaylistOpen) return;

//     fetchPlaylists();
//   }, [isAddToPlaylistOpen]);

//   const fetchPlaylists = async () => {
//     try {
//       setLoading(true);

//       const res = await getUserPlaylists(user._id);

//       dispatch(setPlaylists(res.data));
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAdd = async (playlistId) => {
//     try {
//       await addVideoToPlaylist(playlistId, selectedVideoId);

//       dispatch(
//         setPlaylists(
//           playlists.map((playlist) =>
//             playlist._id === playlistId
//               ? {
//                   ...playlist,
//                   totalVideos: playlist.totalVideos + 1,
//                 }
//               : playlist,
//           ),
//         ),
//       );

//       alert("Video added successfully.");
//       dispatch(closeAddToPlaylistModal());
//     } catch (error) {
//       console.log(error);

//       alert(
//         error?.response?.data?.message || "Unable to add video to playlist.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVideoRemove = async (playlistId) => {
//     await removeVideoFromPlaylist(playlistId, selectedVideoId);

//     fetchPlaylists();
//   };

//   if (!isAddToPlaylistOpen) return null;

//   return (
//     <div
//       onClick={handleClose}
//       className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
//     >
//       <div
//         onClick={(e) => e.stopPropagation()}
//         className="bg-white rounded-xl w-full max-w-md"
//       >
//         {/* Header */}

//         <div className="flex items-center justify-between border-b p-5">
//           <h2 className="text-xl font-semibold">Save to Playlist</h2>

//           <button
//             onClick={handleClose}
//             className="hover:bg-gray-100 rounded-full p-2"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Body */}

//         <div className="max-h-96 overflow-y-auto">
//           {loading ? (
//             <div className="py-10 text-center">Loading playlists...</div>
//           ) : playlists.length === 0 ? (
//             <div className="py-12 text-center text-gray-500">
//               No playlists found.
//               <br />
//               Create one first.
//             </div>
//           ) : (
//             playlists.map((playlist) => {
//               const alreadyAdded = playlist.videos?.some(
//                 (video) => video._id === selectedVideoId,
//               );

//               return (
//                 <div
//                   key={playlist._id}
//                   className="flex items-center justify-between px-5 py-4 border-b hover:bg-gray-50"
//                 >
//                   <div>
//                     <h3 className="font-medium">{playlist.name}</h3>

//                     <p className="text-sm text-gray-500">
//                       {playlist.totalVideos} videos
//                     </p>
//                   </div>

//                   {alreadyAdded ? (
//                     <button
//                       onClick={() => handleVideoRemove(playlist._id)}
//                       className="bg-gray-200 hover:bg-red-100 text-red-600 px-4 py-2 rounded"
//                     >
//                       Remove
//                     </button>
//                   ) : (
//                     <button
//                       onClick={() => handleAdd(playlist._id)}
//                       className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
//                     >
//                       Add
//                     </button>
//                   )}
//                 </div>
//               );
//             })
//           )}
//         </div>

//         {/* Footer */}

//         <div className="border-t p-4 flex justify-end">
//           <button
//             onClick={handleClose}
//             className="px-5 py-2 rounded-lg border hover:bg-gray-100"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddToPlaylistModal;


import { useEffect, useState } from "react";
import { X, Check, Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getUserPlaylists, addVideoToPlaylist, removeVideoFromPlaylist } from "../services/playlist.service";
import { closeAddToPlaylistModal, setPlaylists } from "../store/slices/playlistSlice";

const AddToPlaylistModal = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { playlists, isAddToPlaylistOpen, selectedVideoId } = useSelector((state) => state.playlist);
  const [loading, setLoading] = useState(false);
  const [actionId, setActionId] = useState(null);

  useEffect(() => {
    if (!isAddToPlaylistOpen) return;
    const fetch = async () => {
      try {
        setLoading(true);
        const res = await getUserPlaylists(user._id);
        dispatch(setPlaylists(res.data));
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [isAddToPlaylistOpen]);

  if (!isAddToPlaylistOpen) return null;

  const handleClose = () => dispatch(closeAddToPlaylistModal());

  const handleAdd = async (playlistId) => {
    try {
      setActionId(playlistId);
      await addVideoToPlaylist(playlistId, selectedVideoId);
      dispatch(setPlaylists(
        playlists.map((p) =>
          p._id === playlistId ? { ...p, totalVideos: p.totalVideos + 1 } : p
        )
      ));

      dispatch(closeAddToPlaylistModal())
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to add video.");
    } finally {
      setActionId(null);
    }
  };

  const handleRemove = async (playlistId) => {
    try {
      setActionId(playlistId);
      await removeVideoFromPlaylist(playlistId, selectedVideoId);
      dispatch(setPlaylists(
        playlists.map((p) =>
          p._id === playlistId
            ? { ...p, videos: p.videos?.filter((v) => v._id !== selectedVideoId), totalVideos: p.totalVideos - 1 }
            : p
        )
      ));
    } finally {
      setActionId(null);
    }
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-sm shadow-xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold">Save to playlist</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* List */}
        <div className="max-h-72 overflow-y-auto">
          {loading ? (
            <div className="flex justify-center py-10">
              <div className="w-6 h-6 border-3 border-gray-200 border-t-red-600 rounded-full animate-spin" />
            </div>
          ) : playlists.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-sm text-gray-400">No playlists yet</p>
              <p className="text-xs text-gray-400 mt-1">Create one first</p>
            </div>
          ) : (
            playlists.map((playlist) => {
              const added = playlist.videos?.some((v) => v._id === selectedVideoId);
              return (
                <div
                  key={playlist._id}
                  className="flex items-center justify-between px-5 py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {added && (
                      <div className="w-4 h-4 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                        <Check size={10} className="text-white" strokeWidth={3} />
                      </div>
                    )}
                    <div>
                      <p className={`text-sm font-medium ${added ? "text-red-600" : "text-gray-800"}`}>
                        {playlist.name}
                      </p>
                      <p className="text-xs text-gray-400">{playlist.totalVideos} videos</p>
                    </div>
                  </div>

                  {added ? (
                    <button
                      onClick={() => handleRemove(playlist._id)}
                      disabled={actionId === playlist._id}
                      className="h-7 px-3 rounded-lg text-xs font-medium border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 transition-colors disabled:opacity-50"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAdd(playlist._id)}
                      disabled={actionId === playlist._id}
                      className="h-7 px-3 rounded-lg text-xs font-medium bg-red-600 hover:bg-red-700 text-white transition-colors disabled:opacity-50"
                    >
                      <Plus size={12} className="inline mr-1" />Add
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="px-5 py-3 border-t border-gray-100 flex justify-end">
          <button
            onClick={handleClose}
            className="h-8 px-4 rounded-lg border border-gray-200 text-xs font-medium hover:bg-gray-50 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddToPlaylistModal;