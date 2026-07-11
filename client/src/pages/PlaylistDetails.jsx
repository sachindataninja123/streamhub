import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Calendar,
  Eye,
  PlaySquare,
  Edit,
  Trash2,
  PlayCircle,
  Clock,
} from "lucide-react";

import {
  getPlaylistById,
  removeVideoFromPlaylist,
} from "../services/playlist.service";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentPlaylist } from "../store/slices/playlistSlice";
import EditPlaylistModal from "../components/EditPlaylistModal";
import DeleteConfirmModel from "../components/DeleteConfirmModel";

const PlaylistDetails = () => {
  const { playlistId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [hoveredVideo, setHoveredVideo] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { currentPlaylist } = useSelector((state) => state.playlist);

  useEffect(() => {
    fetchPlaylist();
  }, [playlistId]);

  const fetchPlaylist = async () => {
    try {
      const res = await getPlaylistById(playlistId);

      console.log(res.data);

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

  // ---- Loading state ----
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-8 animate-pulse">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="aspect-video rounded-xl bg-gray-200" />
            <div className="h-8 w-3/4 bg-gray-200 rounded mt-5" />
            <div className="h-4 w-full bg-gray-200 rounded mt-3" />
            <div className="h-4 w-2/3 bg-gray-200 rounded mt-2" />
            <div className="flex items-center gap-3 mt-6">
              <div className="w-12 h-12 rounded-full bg-gray-200" />
              <div className="h-4 w-24 bg-gray-200 rounded" />
            </div>
          </div>
          <div className="md:col-span-2 space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-4 border rounded-xl p-3">
                <div className="w-60 aspect-video rounded-lg bg-gray-200 shrink-0" />
                <div className="flex-1 space-y-2 py-1">
                  <div className="h-4 w-3/4 bg-gray-200 rounded" />
                  <div className="h-3 w-1/3 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---- Empty / not found state ----
  if (!currentPlaylist) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center px-6">
        <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
          <PlaySquare size={28} className="text-gray-400" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">
          Playlist not found
        </h2>
        <p className="text-gray-500 mt-1 max-w-sm">
          This playlist may have been removed, or the link isn&apos;t quite
          right.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid md:grid-cols-3 gap-10">
        {/* LEFT — playlist summary */}
        <div className="md:sticky md:top-20 self-start">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-linear-to-br from-gray-800 to-gray-900 shadow-sm ring-1 ring-black/5">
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

            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/0 to-black/0" />
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/70 backdrop-blur-sm text-white text-xs font-mono font-medium px-2.5 py-1 rounded-full">
              <PlayCircle size={14} />
              {currentPlaylist.totalVideos}
            </div>
          </div>

          <h1 className="text-3xl font-bold tracking-tight mt-6 text-gray-900">
            {currentPlaylist.name}
          </h1>

          {currentPlaylist.description && (
            <p className="text-gray-600 mt-2 leading-relaxed">
              {currentPlaylist.description}
            </p>
          )}

          <div className="flex items-center gap-3 mt-6 pb-6 border-b border-gray-100">
            <img
              src={currentPlaylist?.owner?.avatar?.url}
              alt={currentPlaylist?.owner.username}
              className="w-11 h-11 rounded-full object-cover ring-2 ring-white shadow-sm"
            />

            <div>
              <h3 className="font-semibold text-gray-900 text-sm">
                {currentPlaylist?.owner.username}
              </h3>
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                Playlist owner
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 text-sm text-gray-600 ">
            <div className="flex items-center gap-2.5">
              <PlaySquare size={16} className="text-violet-500" />
              {currentPlaylist?.totalVideos} videos
            </div>

            <div className="flex items-center gap-2.5">
              <Eye size={16} className="text-violet-500" />
              {currentPlaylist?.totalViews.toLocaleString()} total views
            </div>

            <div className="flex items-center gap-2.5">
              <Calendar size={16} className="text-violet-500" />
              Created{" "}
              {new Date(currentPlaylist?.createdAt).toLocaleDateString(
                "en-US",
                {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                },
              )}
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <button
              onClick={() => setEditOpen(true)}
              className="flex items-center justify-center gap-2 flex-1 bg-blue-500 hover:bg-blue-600 transition-colors text-white text-sm font-medium px-4 py-2.5 rounded-lg cursor-pointer"
            >
              <Edit size={16} />
              Edit
            </button>

            <button
              onClick={() => setDeleteOpen(true)}
              className="flex items-center justify-center gap-2 flex-1 bg-red-500 hover:bg-red-600 border border-gray-200 hover:border-red-200 transition-colors text-white text-sm font-medium px-4 py-2.5 rounded-lg cursor-pointer"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </div>

        {/* RIGHT — video list */}
        <div className="md:col-span-2">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Videos
            </h2>
            {currentPlaylist?.videos.length > 0 && (
              <span className="text-sm text-gray-400 font-mono">
                {currentPlaylist.videos.length}{" "}
                {currentPlaylist.videos.length === 1 ? "item" : "items"}
              </span>
            )}
          </div>

          {currentPlaylist?.videos.length === 0 ? (
            <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-14 text-center">
              <PlaySquare size={48} className="mx-auto text-gray-300" />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                No videos yet
              </h3>
              <p className="text-gray-500 mt-1.5 text-sm">
                Videos you add to this playlist will show up here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {currentPlaylist?.videos.map((video, index) => (
                <div
                  key={video._id}
                  onMouseEnter={() => setHoveredVideo(video._id)}
                  onMouseLeave={() => setHoveredVideo(null)}
                  className="group flex gap-4 border border-gray-100 rounded-xl p-3 hover:border-gray-200 hover:shadow-sm transition-all"
                >
                  <div className="hidden sm:flex items-center justify-center w-6 shrink-0 text-sm font-mono text-gray-300 group-hover:text-violet-500 transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <Link
                    to={`/watch/${video._id}`}
                    className="flex gap-4 flex-1 min-w-0"
                  >
                    <div className="relative w-40 sm:w-60 aspect-video rounded-lg overflow-hidden shrink-0 bg-gray-100">
                      <img
                        src={video.thumbnail?.url}
                        className="w-full h-full object-cover"
                        alt={video.title}
                      />
                      {video.duration && (
                        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[11px] font-mono px-1.5 py-0.5 rounded">
                          {video.duration}
                        </span>
                      )}
                      <div
                        className={`absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity ${
                          hoveredVideo === video._id
                            ? "opacity-100"
                            : "opacity-0"
                        }`}
                      >
                        <PlayCircle size={28} className="text-white" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0 py-0.5">
                      <h3 className="font-semibold text-gray-900 line-clamp-2 leading-snug">
                        {video.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1.5">
                        {video.owner.username}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5 font-mono">
                        {video.views.toLocaleString()} views
                      </p>
                    </div>
                  </Link>

                  <button
                    onClick={() => handleVideoRemove(video._id)}
                    className="self-center p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors cursor-pointer shrink-0"
                    aria-label={`Remove ${video.title} from playlist`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <EditPlaylistModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        playlist={currentPlaylist}
        onUpdated={(updated) =>
          dispatch(setCurrentPlaylist({ ...currentPlaylist, ...updated }))
        }
      />

      <DeleteConfirmModel
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        playlist={currentPlaylist}
        onDeleted={() => navigate(-1)}
      />
    </div>
  );
};

export default PlaylistDetails;
