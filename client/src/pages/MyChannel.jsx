import { use, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Users, Video } from "lucide-react";
import VideoCard from "../components/VideoCard";
import { getAllVideos } from "../services/Video.service";
import { getUserChannel } from "../services/auth.service";
import { useParams } from "react-router-dom";
import { Bell } from "lucide-react";
import {
  toGetSubscribers,
  toggleSubscription,
} from "../services/subscription.service";
import SubscribersModal from "../components/SubscribersModal";

const MyChannel = () => {
  const { user } = useSelector((state) => state.auth);
  const { username } = useParams();

  const [channel, setChannel] = useState(null);
  const [channelVideos, setChannelVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChannel();
  }, [username]);

  const fetchChannel = async () => {
    try {
      // Channel Details
      const channelRes = await getUserChannel(username);

      setChannel(channelRes.data.data);

      // User Videos
      const videoRes = await getAllVideos({
        userId: channelRes.data.data._id,
      });

      setChannelVideos(videoRes.data.data.docs);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async () => {
    try {
      const res = await toggleSubscription(channel._id);

      setChannel((prev) => ({
        ...prev,
        isSubscribed: res.data.isSubscribed,
        subscribersCount: res.data.subscribersCount,
      }));
    } catch (error) {
      console.log("Subscribe error:", error);
    }
  };
  const isOwnChannel = user?._id === channel?._id;

  const [openSubscribers, setOpenSubscribers] = useState(false);
  const [subscribers, setSubscribers] = useState([]);

  const fetchSubscribers = async () => {
    try {
      const res = await toGetSubscribers(channel._id);

      setSubscribers(res.data.subscribers);
      setOpenSubscribers(true);
    } catch (error) {
      console.log("error", error);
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
    <div className="max-w-7xl mx-auto pb-10">
      {/* Cover */}

      <div className="h-72 rounded overflow-hidden bg-gray-200">
        <img
          src={
            channel.coverImage?.url ||
            "https://placehold.co/1400x350?text=No+Cover"
          }
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}

      <div className="px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between -mt-20">
          <div className="flex items-end gap-6">
            <img
              src={channel.avatar.url}
              alt=""
              className="w-40 h-40 rounded-full border-4 border-white object-cover shadow-lg"
            />

            <div className="pb-4">
              <h1 className="text-3xl font-semibold px-1 bg-red-50 rounded-full inline">{channel.fullname}</h1>

              <p className="text-gray-500 mt-1">@{channel.username}</p>

              <div className="flex gap-6 mt-4 text-gray-600">
                <button
                  onClick={fetchSubscribers}
                  className="hover:underline cursor-pointer hover:text-blue-500"
                >
                  {channel.subscribersCount} Subscribers
                </button>

                <span className="flex items-center gap-2">
                  <Video size={18} />
                  {channelVideos.length} Videos
                </span>
              </div>
            </div>
          </div>

          {!isOwnChannel && (
            <button
              onClick={handleSubscribe}
              className={`px-5 py-2 rounded-full font-medium transition flex items-center justify-center gap-1 cursor-pointer ${
                channel.isSubscribed
                  ? "bg-gray-300 text-black hover:bg-gray-200"
                  : "bg-red-600 text-white hover:bg-red-700"
              }`}
            >
              <Bell size={18} />
              {channel.isSubscribed ? "UnSubscribe" : "Subscribe"}
            </button>
          )}
        </div>

        {/* Videos */}

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-8">Uploaded Videos</h2>

          {channelVideos.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              No videos uploaded yet.
            </div>
          ) : (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {channelVideos.map((video) => (
                <VideoCard key={video._id} video={video} />
              ))}
            </div>
          )}
        </div>
      </div>

      <SubscribersModal
        open={openSubscribers}
        onClose={() => setOpenSubscribers(false)}
        subscribers={subscribers}
      />
    </div>
  );
};

export default MyChannel;
