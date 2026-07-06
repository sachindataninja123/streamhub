import { useEffect, useRef, useState } from "react";
import {
  Search,
  Bell,
  Plus,
  Upload,
  PencilLine,
  LogIn,
  LogOut,
} from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {
  const user = useSelector((state) => state.auth.user);

  const [createOpen, setCreateOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const createRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (createRef.current && !createRef.current.contains(e.target)) {
        setCreateOpen(false);
      }

      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 h-16 bg-gray-100 border-b border-zinc-300 z-50 flex items-center justify-between px-6">
      {/* Logo */}

      <Link to="/">
        <h1 className="text-2xl font-bold text-red-600">StreamHub</h1>
      </Link>

      {/* Search */}

      <div className="flex items-center">
        <input
          placeholder="Search"
          className="bg-gray-200 px-7 py-3 rounded-l-full w-96 outline-none"
        />

        <button className="bg-gray-400 px-5 py-3 rounded-r-full text-white cursor-pointer hover:bg-gray-500 transition">
          <Search size={20} />
        </button>
      </div>

      {/* Right Section */}

      <div className="flex items-center gap-5">
        {/* CREATE */}

        <div className="relative" ref={createRef}>
          <button
            onClick={() => {
              setCreateOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 transition px-4 py-2 rounded-full cursor-pointer"
          >
            <Plus size={18} />
            Create
          </button>

          {createOpen && (
            <div className="absolute right-0 mt-4 w-42 bg-gray-100 rounded-md shadow-xl overflow-hidden">
              <Link
                to="/upload"
                onClick={() => setCreateOpen(false)}
                className="flex items-center gap-3 px-4 py-3 border-b hover:bg-blue-100"
              >
                <Upload size={18} />
                Upload Video
              </Link>

              <Link
                to="/tweet/create"
                onClick={() => setCreateOpen(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-blue-100"
              >
                <PencilLine size={18} />
                Create Tweet
              </Link>
            </div>
          )}
        </div>

        {/* Notification */}

        <button className="hover:text-red-600 transition cursor-pointer">
          <Bell />
        </button>

        {/* PROFILE */}

        <div className="relative" ref={profileRef}>
          <button
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setCreateOpen(false);
            }}
            className="rounded-full border-2 border-red-500 w-11 h-11 overflow-hidden cursor-pointer"
          >
            <img
              src={user?.avatar?.url}
              alt={user?.fullname}
              className="w-full h-full object-cover"
            />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-3 w-52 bg-gray-100 rounded-md shadow-xl  overflow-hidden">
              {/* User Info */}

              <div className="px-4 py-4 border-b">
                <div className="flex gap-3">
                  <img
                    src={user?.avatar?.url}
                    alt={user?.fullname}
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {user?.fullname}
                    </h3>

                    <p className="text-sm text-gray-500 break-all">
                      {user?.email}
                    </p>
                  </div>
                </div>
              </div>

              {/* Menu */}

              <div>
                {user ? (
                  <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-red-50 text-red-600 cursor-pointer">
                    <LogOut size={18} />
                    Logout
                  </button>
                ) : (
                  <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-100 cursor-pointer">
                    <LogIn size={18} />
                    Login
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
