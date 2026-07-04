import { useEffect, useState } from "react";
import { Image } from "lucide-react";
import {
  getVideoById,
  updateVideoDetails,
  updateVideoThumbnail,
} from "../services/Video.service";
import { useNavigate, useParams } from "react-router-dom";

const EditVideo = () => {
  const { videoId } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState("");

  useEffect(() => {
    fetchVideo();
  }, []);

  const fetchVideo = async () => {
    try {
      const res = await getVideoById(videoId);

      const video = res.data.data.video;

      setTitle(video.title);
      setDescription(video.description);
      setThumbnailPreview(video.thumbnail.url);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleThumbnailChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setThumbnail(file);
    setThumbnailPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      //update title & description
      await updateVideoDetails(videoId, {
        title,
        description,
      });

      // update thumbnail if selected
      if (thumbnail) {
        const formData = new FormData();
        formData.append("thumbnail", thumbnail);

        await updateVideoThumbnail(videoId, formData);
      }

      alert("Video updated successfully!");
      navigate("/my-videos");
    } catch (error) {
      console.log("Thumbnail error:", error);
      alert("failed to update video.");
    } finally {
      setSaving(false);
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
    <div className="max-w-5xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-8">Edit Video</h1>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-10">
        {/* Thumbnail */}

        <div>
          <label className="font-semibold block mb-3">Thumbnail</label>

          <label className="cursor-pointer">
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleThumbnailChange}
            />

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 hover:border-blue-500">
              <img
                src={thumbnailPreview}
                className="rounded-lg w-full aspect-video object-cover"
                alt=""
              />

              <div className="flex justify-center mt-4">
                <div className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg">
                  <Image size={18} />
                  Change Thumbnail
                </div>
              </div>
            </div>
          </label>
        </div>

        {/* Details */}

        <div className="space-y-6">
          <div>
            <label className="block font-semibold mb-2">Title</label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Description</label>

            <textarea
              rows={8}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-lg p-3 resize-none outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            disabled={saving}
            className="w-full bg-red-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-lg font-semibold transition"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditVideo;
