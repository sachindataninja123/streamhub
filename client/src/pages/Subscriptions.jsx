import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getSubscribedChannels } from "../services/subscription.service";
import SubscriptionCard from "../components/SubscriptionCard";

const Subscriptions = () => {
  const { user } = useSelector((state) => state.auth);

  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChannels();
  }, []);

  const fetchChannels = async () => {
    try {
      const res = await getSubscribedChannels(user._id);

      setChannels(res.data.subscribedChannels);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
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
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-semibold mb-8">
        Subscribed Channels
      </h1>

      {channels.length === 0 ? (
        <div className="text-center text-gray-500 py-20">
          You haven't subscribed to any channels.
        </div>
      ) : (
        <div className="space-y-5">
          {channels.map((item) => (
            <SubscriptionCard
              key={item._id}
              channel={item.channel}
              latestVideo={item.latestVideo}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Subscriptions;