import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import VideoCard from "../components/VideoCard";
import {
  getWatchHistory,
  removeFromHistory,
  clearWatchHistory,
} from "../services/history.service";

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await getWatchHistory();
      setHistory(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (videoId) => {
    // optimistic update
    const prev = history;
    setHistory((h) => h.filter((v) => v._id !== videoId));

    try {
      await removeFromHistory(videoId);
    } catch (error) {
      console.log(error);
      setHistory(prev); // roll back on failure
    }
  };

  const handleClearAll = async () => {
    if (
      !window.confirm("Clear your entire watch history? This can't be undone.")
    )
      return;

    const prev = history;
    setHistory([]); // optimistic

    try {
      await clearWatchHistory();
    } catch (error) {
      console.log(error);
      setHistory(prev); // roll back on failure
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="h-7 w-48 bg-gray-200 rounded-md animate-pulse mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-video w-full bg-gray-200 rounded-xl animate-pulse" />
              <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse" />
              <div className="h-3 w-1/2 bg-gray-200 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Watch History</h1>
        <div className="flex items-center gap-4">
          {history.length > 0 && (
            <span className="text-sm text-gray-500">
              {history.length} video{history.length !== 1 ? "s" : ""}
            </span>
          )}
          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center gap-1.5 text-sm text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
            >
              <Trash2 size={15} /> Clear all
            </button>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-24 px-6">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-lg font-medium text-gray-900 mb-1">
            No watch history yet
          </h2>
          <p className="text-sm text-gray-500 max-w-sm">
            Videos you watch will show up here so you can easily find them
            again.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {history.map((video) => (
            <div key={video._id} className="transition-transform duration-200">
              <VideoCard video={video} onRemove={handleRemove} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
