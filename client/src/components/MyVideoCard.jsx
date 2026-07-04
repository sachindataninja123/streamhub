import { Pencil, Trash2, Eye, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MyVideoCard = ({ video, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-md transition p-5">
      <div className="flex gap-6">
        {/* Thumbnail */}

        <img
          src={video.thumbnail.url}
          alt=""
          className="w-71 aspect-video rounded-lg object-cover"
        />

        {/* Details */}

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-semibold">{video.title}</h2>

            <p className="text-gray-500 mt-2 line-clamp-2">
              {video.description}
            </p>

            <div className="flex gap-6 mt-5 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Eye size={16} />
                {video.views} Views
              </span>

              <span className="flex items-center gap-1">
                <Heart size={16} />
                {video.likesCount} Likes
              </span>

              <span>{video.duration}</span>
            </div>
          </div>

          {/* Buttons */}

          <div className="flex gap-4 mt-6">
            <button
              onClick={() => navigate(`/videos/${video._id}/edit`)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
            >
              <Pencil size={18} />
              Edit
            </button>

            <button
              onClick={() => onDelete(video)}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
            >
              <Trash2 size={18} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyVideoCard;
