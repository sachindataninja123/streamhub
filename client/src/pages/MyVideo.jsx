import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import MyVideoCard from "../components/MyVideoCard";
import {
  deleteVideos,
  getAllVideos,
  togglePublishStatus,
} from "../services/Video.service";
import { Trash2 } from "lucide-react";

const MyVideos = () => {
  const { user } = useSelector((state) => state.auth);

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const openDeleteModal = (video) => {
    setSelectedVideo(video);
    setShowDeleteModal(true);
  };

  useEffect(() => {
    fetchMyVideos();
  }, []);

  const fetchMyVideos = async () => {
    try {
      const res = await getAllVideos({
        userId: user._id,
      });

      setVideos(res.data.data.docs);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteVideos(selectedVideo._id);

      setVideos((prev) =>
        prev.filter((video) => video._id !== selectedVideo._id),
      );

      setShowDeleteModal(false);
      setSelectedVideo(null);

      alert("Video deleted successfully!");
    } catch (error) {
      console.log("video delete Error :", error);
      alert("Failed to delete video.");
    }
  };

  const handleTogglePublish = async (videoId) => {
    try {
      const res = await togglePublishStatus(videoId);

      const isPublished = res.data.data.isPublished;

      setVideos((prev) =>
        prev.map((video) =>
          video._id === videoId ? { ...video, isPublished } : video,
        ),
      );
    } catch (error) {
      console.log(error);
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
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">My Videos</h1>

        <p className="text-gray-500 mt-2">Manage your uploaded videos.</p>
      </div>

      {videos.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          You haven't uploaded any videos yet.
        </div>
      ) : (
        <div className="space-y-6">
          {videos.map((video) => (
            <MyVideoCard
              key={video._id}
              video={video}
              onDelete={openDeleteModal}
              onTogglePublish={handleTogglePublish}
            />
          ))}
        </div>
      )}

      {showDeleteModal && (
        <div onClick={(e) => e.stopPropagation()} className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-105 p-6">
            <h2 className="text-base font-bold text-gray-800">Delete this Video</h2>

            <p className="text-gray-500 text-sm mt-3">
              Are you sure you want to delete
              <span className="font-semibold text-black">
                {" "}
                "{selectedVideo?.title}"
              </span>
              ?
            </p>

            <p className="text-red-500 mt-2 text-sm">
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedVideo(null);
                }}
                className="flex-1 h-9 rounded-md bg-white text-black border hover:bg-gray-100 text-sm font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="flex-1 h-9 cursor-pointer rounded-md bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors flex items-center justify-center gap-1.5"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyVideos;
