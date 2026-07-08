import { useEffect, useState } from "react";
import { getAllTweets } from "../services/tweet.service";
import TweetCard from "../components/TweetCard";
import { useDispatch, useSelector } from "react-redux";
import { openCreateModal, setTweets } from "../store/slices/tweetSlice";
import { PenLine } from "lucide-react";

// const Community = () => {
//   const [loading, setLoading] = useState(true);

//   const { tweets } = useSelector((state) => state.tweet);

//   const dispatch = useDispatch();

//   useEffect(() => {
//     fetchTweets();
//   }, []);

//   const fetchTweets = async () => {
//     try {
//       const res = await getAllTweets();

//       dispatch(setTweets(res.data));
//     } catch (error) {
//       console.log("Fetch Tweets Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-[70vh]">
//         Loading tweets...
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-3xl mx-auto py-8 px-4">
//       <h1 className="text-3xl font-bold mb-8">Community</h1>

//       <button
//         onClick={() => dispatch(openCreateModal())}
//         className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
//       >
//         Create Post
//       </button>

//       {tweets.length === 0 ? (
//         <div className="text-center text-gray-500 py-20">No posts yet.</div>
//       ) : (
//         <div className="space-y-6">
//           {tweets.map((tweet) => (
//             <TweetCard key={tweet._id} tweet={tweet}  />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Community;

const CommunityPage = () => {
  const [isloading, setIsLoading] = useState(true);
  const { user } = useSelector((state) => state.auth);

  const { tweets } = useSelector((state) => state.tweet);

  const dispatch = useDispatch();

  useEffect(() => {
    fetchTweets();
  }, []);

  const fetchTweets = async () => {
    try {
      const res = await getAllTweets();

      dispatch(setTweets(res.data));
    } catch (error) {
      console.log("Fetch Tweets Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isloading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        Loading tweets...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold">Community</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Share your thoughts with the community
        </p>
      </div>

      {/* Create box */}
      <div
        onClick={() => dispatch(openCreateModal())}
        className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-3 mb-5 cursor-pointer hover:border-gray-300 transition-colors"
      >
        {user?.avatar?.url ? (
          <img
            src={user.avatar.url}
            alt=""
            className="w-9 h-9 rounded-full object-cover shrink-0"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-sm font-semibold shrink-0">
            {user?.username?.[0]?.toUpperCase()}
          </div>
        )}
        <div className="flex-1 h-9 bg-gray-50 border border-gray-200 rounded-full flex items-center px-4 text-sm text-gray-400">
          Share something with the community...
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            dispatch(openCreateModal());
          }}
          className="h-9 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-full transition-colors shrink-0 flex items-center gap-1.5"
        >
          <PenLine size={14} /> Post
        </button>
      </div>

      {/* Feed */}
      {isloading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-gray-200 border-t-red-600 rounded-full animate-spin" />
        </div>
      ) : tweets.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-3">📝</p>
          <p className="font-medium text-gray-500">No posts yet</p>
          <p className="text-sm text-gray-400 mt-1">
            Be the first to share something!
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {tweets.map((tweet) => (
            <TweetCard key={tweet._id} tweet={tweet} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommunityPage;
