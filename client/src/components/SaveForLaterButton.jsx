import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Bookmark, BookmarkCheck } from "lucide-react";
import {
  addSavedVideo,
  removeSavedVideo,
} from "../store/slices/watchLaterSlice";
import { toggleSavedForLater } from "../services/watchLater.service";

const SaveForLaterButton = ({ video, showLabel = false }) => {
  const dispatch = useDispatch();
  const { savedIds } = useSelector((state) => state.watchLater);
  const isSaved = savedIds.includes(video?._id);

  const handleToggle = async (e) => {
    e.stopPropagation();
    e.preventDefault();

    if (isSaved) {
      dispatch(removeSavedVideo(video._id));
    } else {
      dispatch(addSavedVideo(video));
    }

    const res = await toggleSavedForLater(video._id);

    // reconcile in case the optimistic update was wrong (e.g. race condition)
    if (res && res.data.saved !== !isSaved) {
      if (res.data.saved) {
        dispatch(addSavedVideo(video));
      } else {
        dispatch(removeSavedVideo(video._id));
      }
    }
  };

  return (
    <button
      onClick={handleToggle}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer text-sm font-medium"
    >
      {isSaved ? (
        <BookmarkCheck size={18} className="text-red-600" />
      ) : (
        <Bookmark size={18} className="text-gray-700" />
      )}
      {showLabel && <span>{isSaved ? "Saved" : "Save"}</span>}
    </button>
  );
};

export default SaveForLaterButton;
