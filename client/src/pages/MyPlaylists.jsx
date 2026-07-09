// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { getUserPlaylists } from "../services/playlist.service";
// import {
//   openCreatePlaylistModal,
//   setPlaylists,
// } from "../store/slices/playlistSlice";
// import PlaylistCard from "../components/PlaylistCard";

// const MyPlaylists = () => {
//   const dispatch = useDispatch();

//   const [openModal, setOpenModal] = useState(false);

//   const { playlists } = useSelector((state) => state.playlist);
//   const { user } = useSelector((state) => state.auth);

//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchPlaylists();
//   }, []);

//   const fetchPlaylists = async () => {
//     try {
//       const res = await getUserPlaylists(user._id);

//       dispatch(setPlaylists(res.data));
//     } catch (error) {
//       console.log("FETCH USER PLAYLIST ERROR:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-[70vh]">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto p-6">
//       <div className="flex items-center justify-between mb-8">
//         <h1 className="text-2xl font-semibold">My Playlists</h1>

//         <button
//           onClick={() => dispatch(openCreatePlaylistModal())}
//           className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 cursor-pointer"
//         >
//           + Create Playlist
//         </button>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {playlists.length === 0 ? (
//           <div className="col-span-full text-center text-gray-500 py-20">
//             No playlists found.
//           </div>
//         ) : (
//           playlists.map((playlist) => (
//             <PlaylistCard key={playlist._id} playlist={playlist} />
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyPlaylists;


import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, ListVideo } from "lucide-react";
import { getUserPlaylists } from "../services/playlist.service";
import { openCreatePlaylistModal, setPlaylists } from "../store/slices/playlistSlice";
import PlaylistCard from "../components/PlaylistCard";

const MyPlaylists = () => {
  const dispatch = useDispatch();
  const { playlists } = useSelector((state) => state.playlist);
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getUserPlaylists(user._id);
        dispatch(setPlaylists(res.data));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-red-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-semibold">My Playlists</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Manage and organise your video collections
          </p>
        </div>
        <button
          onClick={() => dispatch(openCreatePlaylistModal())}
          className="flex items-center gap-1.5 h-9 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus size={15} /> New playlist
        </button>
      </div>

      {playlists.length === 0 ? (
        <div className="text-center py-24">
          <ListVideo size={44} className="mx-auto text-gray-200 mb-3" />
          <p className="font-medium text-gray-400">No playlists yet</p>
          <p className="text-sm text-gray-400 mt-1">
            Create your first playlist to organise your videos
          </p>
          <button
            onClick={() => dispatch(openCreatePlaylistModal())}
            className="mt-4 h-9 px-5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Create playlist
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist._id} playlist={playlist} />
          ))}

          {/* Create new card */}
          <button
            onClick={() => dispatch(openCreatePlaylistModal())}
            className="aspect-video rounded-xl border-2 border-dashed border-gray-200 hover:border-red-300 hover:bg-red-50 transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer"
          >
            <Plus size={24} className="text-gray-300" />
            <span className="text-xs text-gray-400">New playlist</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default MyPlaylists;