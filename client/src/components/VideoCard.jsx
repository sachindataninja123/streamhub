const VideoCard = () => {
  return (
    <div className="cursor-pointer">
      <div className="aspect-video bg-gray-200 rounded-xl" />

      <div className="flex gap-3 mt-3">
        <div className="w-11 h-9 rounded-full bg-gray-300" />

        <div>
          <h2 className="font-semibold line-clamp-2 text-black">
            Building StreamHub with MERN Stack
          </h2>

          <p className="text-sm text-zinc-400">Sachin Kushwaha</p>

          <p className="text-sm text-zinc-500">25K views • 2 days ago</p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
