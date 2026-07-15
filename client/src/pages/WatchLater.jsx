import { useSelector } from "react-redux";
import VideoCard from "../components/VideoCard"; 

const WatchLaterPage = () => {
  const { savedVideos } = useSelector((state) => state.watchLater);

  console.log(savedVideos);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Watch Later</h1>

      {savedVideos.length === 0 ? (
        <p className="text-gray-500 text-sm">
          Videos you save will show up here.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {savedVideos.map((video) => (
            <VideoCard key={video._id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WatchLaterPage;
