import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import MyVideoCard from "../components/MyVideoCard";
import { getAllVideos } from "../services/Video.service";

const MyVideos = () => {
  const { user } = useSelector((state) => state.auth);

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyVideos();
  }, []);

  const fetchMyVideos = async () => {
    try {
      const res = await getAllVideos({
        userId: user._id,
      });

      setVideos(res.data.data.docs);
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Videos</h1>

        <p className="text-gray-500 mt-2">
          Manage your uploaded videos.
        </p>
      </div>

      {videos.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          You haven't uploaded any videos yet.
        </div>
      ) : (
        <div className="space-y-6">
          {videos.map((video) => (
            <MyVideoCard
              key={video._id}
              video={video}
              setVideos={setVideos}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyVideos;