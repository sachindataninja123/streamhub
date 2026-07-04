import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Category from "../components/Category";
import VideoCard from "../components/VideoCard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { getAllVideos } from "../services/Video.service";
import { setLoading, setError, setVideos } from "../store/slices/videoSlice";

const Home = () => {
  const dispatch = useDispatch();

  const { videos, isLoading } = useSelector((state) => state.video);

  const videoState = useSelector((state) => state.video);

  console.log(videoState)

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      dispatch(setLoading(true));

      const res = await getAllVideos();

      dispatch(setVideos(res.data.data.docs));

      console.log(res.data.docs)
    } catch (error) {
      dispatch(
        setError(error.response?.data?.message || "Failed to fetch Videos"),
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <p className="text-lg">Loading videos...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white">
      <main className="flex-1 overflow-y-auto w-full">
        <Category />

        <div
          className="grid gap-6 p-6
                          grid-cols-1
                          sm:grid-cols-2
                          lg:grid-cols-3
                          xl:grid-cols-4"
        >
          {!isLoading && videos.length === 0 ? (
            <div className="col-span-full text-center py-20 text-gray-500">
              No videos uploaded yet.
            </div>
          ) : (
            videos.map((video) => <VideoCard key={video._id} video={video} />)
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;
