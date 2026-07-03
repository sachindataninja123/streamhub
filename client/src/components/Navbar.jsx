import { Search, Bell, Upload } from "lucide-react";
import { useSelector } from "react-redux";

const Navbar = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <header className="sticky top-0 h-16 bg-gray-100 border-b z-10 border-zinc-800 flex items-center justify-between px-6">
      <h1 className="text-2xl font-bold text-red-600">StreamHub</h1>

      <div className="flex items-center">
        <input
          placeholder="Search"
          className="bg-gray-200 px-7 py-3 rounded-l-full w-96 outline-none"
        />

        <button className="bg-gray-400 px-5 py-3 rounded-r-full text-white cursor-pointer">
          <Search />
        </button>
      </div>

      <div className="flex items-center gap-5  ">
        <div className="cursor-pointer">
          <Upload />
        </div>

        <div className="cursor-pointer">
          <Bell />
        </div>

        <div className="rounded-full border border-red-400 w-12 h-12">
          <img
            className="rounded-full w-full h-full object-cover"
            src={user?.avatar?.url}
            alt={user?.fullname}
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
