import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Calendar,
  Eye,
  PlaySquare,
  Edit,
  Trash2,
  PlayCircle,
} from "lucide-react";

import {
  getPlaylistById,
  removeVideoFromPlaylist,
} from "../services/playlist.service";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentPlaylist } from "../store/slices/playlistSlice";

const PlaylistDetails = () => {
  const { playlistId } = useParams();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);

  const { currentPlaylist } = useSelector((state) => state.playlist);

  console.log(currentPlaylist);

  useEffect(() => {
    fetchPlaylist();
  }, [playlistId]);

  const fetchPlaylist = async () => {
    try {
      const res = await getPlaylistById(playlistId);

      dispatch(setCurrentPlaylist(res.data));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleVideoRemove = async (videoId) => {
    try {
      await removeVideoFromPlaylist(playlistId, videoId);

      dispatch(
        setCurrentPlaylist({
          ...currentPlaylist,
          videos: currentPlaylist.videos.filter(
            (video) => video._id !== videoId,
          ),
          totalVideos: currentPlaylist.totalVideos - 1,
        }),
      );
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        Loading playlist...
      </div>
    );
  }

  if (!currentPlaylist) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        Playlist not found!
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid md:grid-cols-3 gap-8">
        {/* LEFT */}

        <div className="sticky top-20">
          <div className="aspect-video rounded-xl overflow-hidden bg-gray-200">
            {currentPlaylist?.thumbnail?.url ? (
              <img
                src={currentPlaylist.thumbnail.url}
                alt={currentPlaylist.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex justify-center items-center h-full text-gray-500">
                <PlaySquare size={30} />
              </div>
            )}
          </div>

          <h1 className="text-3xl font-bold mt-5">{currentPlaylist.name}</h1>

          <p className="text-gray-600 mt-2">{currentPlaylist.description}</p>

          <div className="flex items-center gap-3 mt-5">
            <img
              src={currentPlaylist.owner.avatar.url}
              alt={currentPlaylist.owner.username}
              className="w-12 h-12 rounded-full object-cover"
            />

            <div>
              <h3 className="font-semibold">
                {currentPlaylist.owner.username}
              </h3>

              <p className="text-sm text-gray-500">Playlist Owner</p>
            </div>
          </div>

          <div className="mt-6 space-y-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <PlaySquare size={18} />
              {currentPlaylist.totalVideos} Videos
            </div>

            <div className="flex items-center gap-2">
              <Eye size={18} />
              {currentPlaylist.totalViews} Total Views
            </div>

            <div className="flex items-center gap-2">
              <Calendar size={18} />
              {new Date(currentPlaylist.createdAt).toLocaleDateString()}
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <button className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg">
              <Edit size={18} />
              Edit
            </button>

            <button className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg">
              <Trash2 size={18} />
              Delete
            </button>
          </div>
        </div>

        {/* RIGHT */}

        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-6">Videos</h2>

          {currentPlaylist.videos.length === 0 ? (
            <div className="bg-white border rounded-xl p-12 text-center">
              <PlaySquare size={60} className="mx-auto text-gray-300" />

              <h3 className="mt-4 text-xl font-semibold">No Videos</h3>

              <p className="text-gray-500 mt-2">Add videos to this playlist.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {currentPlaylist.videos.map((video) => (
                <div
                  key={video._id}
                  className="flex gap-4 border rounded-xl p-3 hover:bg-gray-50"
                >
                  <Link
                    to={`/watch/${video._id}`}
                    className="flex gap-4 flex-1"
                  >
                    <img
                      src={video.thumbnail.url}
                      className="w-60 aspect-video rounded-lg object-cover"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold">{video.title}</h3>
                      <p className="text-md text-gray-500">
                        {video.owner.username}
                      </p>
                      <p className="text-sm text-gray-500">
                        {video.views} views
                      </p>
                    </div>
                  </Link>

                  <button
                    onClick={() => handleVideoRemove(video._id)}
                    className="self-center p-2 rounded-full hover:bg-red-100 text-red-600 cursor-pointer"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaylistDetails;
