import { useState } from "react";
import { Upload, Image, Video } from "lucide-react";
import { useDispatch } from "react-redux";
import { addVideo, setUploading } from "../store/slices/videoSlice";
import { uploadVideos } from "../services/Video.service";
import { useNavigate } from "react-router-dom";

const UploadVideo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);

  const [videoPreview, setVideoPreview] = useState("");
  const [thumbnailPreview, setThumbnailPreview] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleVideoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setVideoFile(file);
    setVideoPreview(URL.createObjectURL(file));
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setThumbnail(file);
    setThumbnailPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    if (!title || !description || !videoFile || !thumbnail) {
      return alert("All fields are required.");
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("videoFile", videoFile);
    formData.append("thumbnail", thumbnail);

    try {
      dispatch(setUploading(true));

      const { data } = await uploadVideos(formData);

      dispatch(addVideo(data.data));

      setTitle("");
      setDescription("");
      setVideoFile(null);
      setThumbnail(null);
      setVideoPreview("");
      setThumbnailPreview("");

      // toast.success("Video uploaded successfully");

      navigate("/");
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Failed to upload video.");
    } finally {
      dispatch(setUploading(false));
      setLoading(false);
    }
  };

  return (
    <>
      <div className="m-7">
        <h1 className="text-2xl font-semibold text-gray-800">
          Upload a New Video
        </h1>

        <p className="text-gray-500 mt-2">
          Share your content with the StreamHub community.
        </p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="flex items-center justify-between gap-6 text-white px-6 py-4">
          <div className="space-y-8 w-[50%]">
            {/* Video Upload */}

            <label className="block">
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleVideoChange}
              />

              <div className="border-2 border-dashed border-gray-300 rounded-2xl bg-white hover:border-blue-500 hover:bg-blue-50 transition cursor-pointer p-10">
                {videoPreview ? (
                  <video
                    controls
                    src={videoPreview}
                    className="rounded-xl w-full"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <div className="bg-blue-100 p-5 rounded-full">
                      <Video size={40} className="text-blue-600" />
                    </div>

                    <h2 className="text-xl font-semibold text-gray-700">
                      Upload Video
                    </h2>

                    <p className="text-gray-500 text-center">
                      Drag & Drop your video here
                      <br />
                      or click to browse
                    </p>
                  </div>
                )}
              </div>
            </label>

            {/* Thumbnail Upload */}

            <label className="block">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleThumbnailChange}
              />

              <div className="border-2 border-dashed border-gray-300 rounded-2xl bg-white hover:border-blue-500 hover:bg-blue-50 transition cursor-pointer p-10">
                {thumbnailPreview ? (
                  <img
                    src={thumbnailPreview}
                    className="rounded-xl w-full h-64 object-cover"
                    alt=""
                  />
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <div className="bg-green-100 p-5 rounded-full">
                      <Image size={40} className="text-green-600" />
                    </div>

                    <h2 className="text-xl font-semibold text-gray-700">
                      Upload Thumbnail
                    </h2>

                    <p className="text-gray-500">Click to choose thumbnail</p>
                  </div>
                )}
              </div>
            </label>
          </div>

          <div className="bg-white w-[50%] shadow-lg rounded-2xl p-8 border border-gray-200 space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Video Details</h2>

            <div>
              <label className="font-medium text-gray-700">Title</label>

              <input
                type="text"
                placeholder="Enter your video title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 outline-none text-black"
              />
            </div>

            <div>
              <label className="font-medium text-gray-700">Description</label>

              <textarea
                rows={8}
                placeholder="Describe your video..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-2 w-full rounded-xl border border-gray-300 p-3 resize-none focus:ring-2 focus:ring-blue-500 outline-none text-black"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 cursor-pointer text-white font-semibold transition flex items-center justify-center gap-2"
            >
              {loading ? (
                "Uploading..."
              ) : (
                <>
                  <Upload size={18} />
                  Upload
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default UploadVideo;
