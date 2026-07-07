import { useEffect, useState } from "react";
import { getAllTweets } from "../services/tweet.service";
import TweetCard from "../components/TweetCard";

const Community = () => {
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTweets();
  }, []);

  const fetchTweets = async () => {
    try {
      const res = await getAllTweets();

      // ApiResponse => { statusCode, data, message }
      console.log(res.data);
      setTweets(res.data);
    } catch (error) {
      console.log("Fetch Tweets Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        Loading tweets...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Community</h1>

      {tweets.length === 0 ? (
        <div className="text-center text-gray-500 py-20">No posts yet.</div>
      ) : (
        <div className="space-y-6">
          {tweets.map((tweet) => (
            <TweetCard key={tweet._id} tweet={tweet} setTweets={setTweets} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Community;
