import { Pencil, Trash2, Eye, EyeOff, Heart, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MyVideoCard = ({ video, onDelete, onTogglePublish }) => {
  const navigate = useNavigate();

  return (
    <div className="flex bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-gray-300 transition-colors">

      {/* Thumbnail */}
      <div className="relative shrink-0 w-56">
        <img
          src={video.thumbnail?.url}
          alt={video.title}
          className="w-full h-full object-cover"
        />
        {/* Published badge */}
        <span
          className={`absolute top-2 left-2 flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full
            ${video.isPublished
              ? "bg-green-600 text-white"
              : "bg-black/60 text-white"
            }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              video.isPublished ? "bg-white" : "bg-gray-400"
            }`}
          />
          {video.isPublished ? "Published" : "Private"}
        </span>
        {/* Duration */}
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
          {video.duration}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between p-4 min-w-0">
        <div>
          <h2 className="font-semibold text-md leading-snug line-clamp-2">
            {video.title}
          </h2>
          <p className="text-gray-500 text-sm mt-1.5 line-clamp-2 leading-relaxed">
            {video.description}
          </p>

          {/* Stats */}
          <div className="flex gap-4 mt-3">
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Eye size={13} /> {video.views?.toLocaleString()} views
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Heart size={13} /> {video.likesCount?.toLocaleString()} likes
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Clock size={13} /> {video.duration}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
          <button
            onClick={() => navigate(`/videos/${video._id}/edit`)}
            className="flex items-center cursor-pointer  gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 transition-colors"
          >
            <Pencil size={13} /> Edit
          </button>

          <button
            onClick={() => onDelete(video)}
            className="flex cursor-pointer  items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors"
          >
            <Trash2 size={13} /> Delete
          </button>

          <div className="w-px h-5 bg-gray-200 mx-1" />

          <button
            onClick={() => onTogglePublish(video._id)}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg text-white transition-colors cursor-pointer 
              ${video.isPublished
                ? "bg-orange-500 hover:bg-orange-600"
                : "bg-green-600 hover:bg-green-700"
              }`}
          >
            {video.isPublished
              ? <><EyeOff size={13} /> Unpublish</>
              : <><Eye size={13} /> Publish</>
            }
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyVideoCard;