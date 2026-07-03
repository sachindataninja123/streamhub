import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Category from "../components/Category";
import VideoCard from "../components/VideoCard";

const videos = new Array(20).fill(null);

const Home = () => {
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
          {videos.map((_, index) => (
            <VideoCard key={index} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;
