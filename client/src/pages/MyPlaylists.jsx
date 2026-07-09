import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserPlaylists } from "../services/playlist.service";
import {
  openCreatePlaylistModal,
  setPlaylists,
} from "../store/slices/playlistSlice";
import PlaylistCard from "../components/PlaylistCard";

const MyPlaylists = () => {
  const dispatch = useDispatch();

  const [openModal, setOpenModal] = useState(false);

  const { playlists } = useSelector((state) => state.playlist);
  const { user } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const fetchPlaylists = async () => {
    try {
      const res = await getUserPlaylists(user._id);

      dispatch(setPlaylists(res.data));
    } catch (error) {
      console.log("FETCH USER PLAYLIST ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">My Playlists</h1>

        <button
          onClick={() => dispatch(openCreatePlaylistModal())}
          className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 cursor-pointer"
        >
          + Create Playlist
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {playlists.length === 0 ? (
          <div className="col-span-full text-center text-gray-500 py-20">
            No playlists found.
          </div>
        ) : (
          playlists.map((playlist) => (
            <PlaylistCard key={playlist._id} playlist={playlist} />
          ))
        )}
      </div>
    </div>
  );
};

export default MyPlaylists;
