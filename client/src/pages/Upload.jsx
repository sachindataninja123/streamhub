import { useState, useRef } from "react";
import { Upload, Video, Image, X, CheckCircle } from "lucide-react";
import { useDispatch } from "react-redux";
import { addVideo, setUploading } from "../store/slices/videoSlice";
import { uploadVideos } from "../services/Video.service";
import { useNavigate } from "react-router-dom";

const MAX_TITLE = 100;
const MAX_DESC = 500;

const UploadVideo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [videoPreview, setVideoPreview] = useState("");
  const [thumbPreview, setThumbPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);

  const videoRef = useRef(null);
  const thumbRef = useRef(null);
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
    setThumbPreview(URL.createObjectURL(file));
  };

  const clearVideo = (e) => {
    e.stopPropagation();
    setVideoFile(null);
    setVideoPreview("");
    videoRef.current.value = "";
  };

  const clearThumb = (e) => {
    e.stopPropagation();
    setThumbnail(null);
    setThumbPreview("");
    thumbRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !videoFile || !thumbnail) {
      return alert("All fields are required.");
    }
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("videoFile", videoFile);
    formData.append("thumbnail", thumbnail);

    try {
      setLoading(true);
      dispatch(setUploading(true));

      // simulate progress — replace with real axios onUploadProgress
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 90) {
            clearInterval(interval);
            return 90;
          }
          return p + Math.random() * 10;
        });
      }, 300);

      const { data } = await uploadVideos(formData);
      clearInterval(interval);
      setProgress(100);
      setUploaded(true);
      dispatch(addVideo(data.data));
      setTimeout(() => navigate("/my-videos"), 1000);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to upload video.");
    } finally {
      dispatch(setUploading(false));
      setLoading(false);
    }
  };

  const isReady = title && description && videoFile && thumbnail;

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-7">
        <h1 className="text-xl font-semibold">Upload video</h1>
        <p className="text-sm text-gray-400 mt-1">
          Share your content with the StreamHub community
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* ── Left ── */}
          <div className="flex flex-col gap-4">
            {/* Video drop zone */}
            <div
              onClick={() => !videoFile && videoRef.current.click()}
              className={`border-2 border-dashed rounded-xl overflow-hidden transition-all
                ${
                  videoFile
                    ? "border-gray-200 cursor-default"
                    : "border-gray-300 hover:border-red-400 hover:bg-red-50 cursor-pointer"
                }`}
            >
              <input
                ref={videoRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleVideoChange}
              />
              {videoPreview ? (
                <div className="relative">
                  <video
                    controls
                    src={videoPreview}
                    className="w-full rounded-t-xl"
                  />
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border-t border-gray-200">
                    <Video size={14} className="text-gray-400" />
                    <span className="text-xs text-gray-500 truncate flex-1">
                      {videoFile.name}
                    </span>
                    <span className="text-xs text-gray-400">
                      {(videoFile.size / 1024 / 1024).toFixed(1)} MB
                    </span>
                    <button
                      type="button"
                      onClick={clearVideo}
                      className="text-red-500 hover:text-red-600"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 py-10 px-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center">
                    <Video size={24} className="text-indigo-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      Upload your video
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Drag & drop or click to browse
                      <br />
                      MP4, MOV, AVI · Max 500MB
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnail drop zone */}
            <div
              onClick={() => !thumbnail && thumbRef.current.click()}
              className={`border-2 border-dashed rounded-xl overflow-hidden transition-all
                ${
                  thumbnail
                    ? "border-gray-200 cursor-default"
                    : "border-gray-300 hover:border-red-400 hover:bg-red-50 cursor-pointer"
                }`}
            >
              <input
                ref={thumbRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleThumbnailChange}
              />
              {thumbPreview ? (
                <div className="relative">
                  <img
                    src={thumbPreview}
                    alt=""
                    className="w-full h-48 object-cover"
                  />
                  <button
                    type="button"
                    onClick={clearThumb}
                    className="absolute top-2 right-2 w-7 h-7 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-colors"
                  >
                    <X size={13} />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 py-8 px-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center">
                    <Image size={24} className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      Upload thumbnail
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      JPG, PNG, WEBP recommended
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── Right ── */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-5">
            <h2 className="text-sm font-semibold pb-3 border-b border-gray-100">
              Video details
            </h2>

            {/* Title */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Give your video a title..."
                value={title}
                maxLength={MAX_TITLE}
                onChange={(e) => setTitle(e.target.value)}
                className="h-10 px-3 border border-gray-200 rounded-lg text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-colors"
              />
              <span className="text-xs text-gray-400 text-right">
                {title.length} / {MAX_TITLE}
              </span>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={7}
                placeholder="Tell viewers about your video..."
                value={description}
                maxLength={MAX_DESC}
                onChange={(e) => setDescription(e.target.value)}
                className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 resize-none transition-colors leading-relaxed"
              />
              <span className="text-xs text-gray-400 text-right">
                {description.length} / {MAX_DESC}
              </span>
            </div>

            {/* Progress bar */}
            {loading && (
              <div>
                <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-600 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1.5">
                  Uploading... {Math.floor(progress)}%
                </p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={!isReady || loading}
              className="h-10 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-auto"
            >
              {uploaded ? (
                <>
                  <CheckCircle size={16} /> Uploaded!
                </>
              ) : loading ? (
                "Uploading..."
              ) : (
                <>
                  <Upload size={16} /> Upload video
                </>
              )}
            </button>

            {!isReady && !loading && (
              <p className="text-xs text-gray-400 text-center -mt-3">
                Fill all fields and select files to upload
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default UploadVideo;
