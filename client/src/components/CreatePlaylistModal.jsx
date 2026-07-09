// import { useState } from "react";
// import { X } from "lucide-react";
// import { useDispatch, useSelector } from "react-redux";

// import { createPlaylist } from "../services/playlist.service";

// import {
//   addPlaylist,
//   closeCreatePlaylistModal,
// } from "../store/slices/playlistSlice";

// const CreatePlaylistModal = () => {
//   const dispatch = useDispatch();

//   const { isCreateModalOpen } = useSelector((state) => state.playlist);

//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [loading, setLoading] = useState(false);

//   if (!isCreateModalOpen) return null;

//   const handleClose = () => {
//     setName("");
//     setDescription("");

//     dispatch(closeCreatePlaylistModal());
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!name.trim() || !description.trim()) {
//       return alert("Please fill all fields.");
//     }

//     try {
//       setLoading(true);

//       const res = await createPlaylist({
//         name,
//         description,
//       });

//       dispatch(addPlaylist(res.data));

//       handleClose();
//     } catch (error) {
//       console.log(error);
//       alert(error.response?.data?.message || "Failed to create playlist");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       onClick={handleClose}
//       className="fixed inset-0 z-50 bg-black/50 flex justify-center items-center"
//     >
//       <div
//         onClick={(e) => e.stopPropagation()}
//         className="bg-white rounded-xl w-full max-w-lg"
//       >
//         {/* Header */}

//         <div className="flex justify-between items-center border-b p-5">
//           <h2 className="text-xl font-semibold">Create Playlist</h2>

//           <button
//             onClick={handleClose}
//             className="p-2 rounded-full hover:bg-gray-100"
//           >
//             <X />
//           </button>
//         </div>

//         {/* Form */}

//         <form onSubmit={handleSubmit} className="p-5 space-y-5">
//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Playlist Name
//             </label>

//             <input
//               type="text"
//               placeholder="React Tutorials"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full border rounded-lg px-4 py-3 outline-none"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Description
//             </label>

//             <textarea
//               rows={4}
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Write description..."
//               className="w-full border rounded-lg px-4 py-3 resize-none outline-none"
//             />
//           </div>

//           <div className="flex justify-end gap-3">
//             <button
//               type="button"
//               onClick={handleClose}
//               className="px-5 py-2 rounded-lg border"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={loading}
//               className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
//             >
//               {loading ? "Creating..." : "Create"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CreatePlaylistModal;


import { useState } from "react";
import { X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { createPlaylist } from "../services/playlist.service";
import { addPlaylist, closeCreatePlaylistModal } from "../store/slices/playlistSlice";

const CreatePlaylistModal = () => {
  const dispatch = useDispatch();
  const { isCreateModalOpen } = useSelector((state) => state.playlist);
  const [name, setName]             = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading]       = useState(false);

  if (!isCreateModalOpen) return null;

  const handleClose = () => {
    setName(""); setDescription("");
    dispatch(closeCreatePlaylistModal());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      setLoading(true);
      const res = await createPlaylist({ name, description });
      dispatch(addPlaylist(res.data));
      handleClose();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create playlist");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold">New playlist</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="px-5 py-5 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. React Tutorials"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 px-3 border border-gray-200 rounded-lg text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                Description
              </label>
              <textarea
                rows={3}
                placeholder="What is this playlist about?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 resize-none transition-colors leading-relaxed"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 px-5 py-3 border-t border-gray-100">
            <button
              type="button"
              onClick={handleClose}
              className="h-8 px-4 rounded-lg border border-gray-200 text-xs font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim() || loading}
              className="h-8 px-5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating..." : "Create playlist"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePlaylistModal;