// import { useEffect, useRef, useState } from "react";
// import {
//   Search,
//   Bell,
//   Plus,
//   Upload,
//   PencilLine,
//   LogIn,
//   LogOut,
// } from "lucide-react";
// import { useSelector } from "react-redux";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const user = useSelector((state) => state.auth.user);

//   const [createOpen, setCreateOpen] = useState(false);
//   const [profileOpen, setProfileOpen] = useState(false);

//   const createRef = useRef(null);
//   const profileRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (createRef.current && !createRef.current.contains(e.target)) {
//         setCreateOpen(false);
//       }

//       if (profileRef.current && !profileRef.current.contains(e.target)) {
//         setProfileOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);

//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <header className="sticky top-0 h-16 bg-gray-100 border-b border-zinc-300 z-50 flex items-center justify-between px-6">
//       {/* Logo */}

//       <Link to="/">
//         <h1 className="text-2xl font-bold text-red-600">StreamHub</h1>
//       </Link>

//       {/* Search */}

//       <div className="flex items-center">
//         <input
//           placeholder="Search"
//           className="bg-gray-200 px-7 py-3 rounded-l-full w-96 outline-none"
//         />

//         <button className="bg-gray-400 px-5 py-3 rounded-r-full text-white cursor-pointer hover:bg-gray-500 transition">
//           <Search size={20} />
//         </button>
//       </div>

//       {/* Right Section */}

//       <div className="flex items-center gap-5">
//         {/* CREATE */}

//         <div className="relative" ref={createRef}>
//           <button
//             onClick={() => {
//               setCreateOpen((prev) => !prev);
//               setProfileOpen(false);
//             }}
//             className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 transition px-4 py-2 rounded-full cursor-pointer"
//           >
//             <Plus size={18} />
//             Create
//           </button>

//           {createOpen && (
//             <div className="absolute right-0 mt-4 w-42 bg-gray-100 rounded-md shadow-xl overflow-hidden">
//               <Link
//                 to="/upload"
//                 onClick={() => setCreateOpen(false)}
//                 className="flex items-center gap-3 px-4 py-3 border-b hover:bg-blue-100"
//               >
//                 <Upload size={18} />
//                 Upload Video
//               </Link>

//               <Link
//                 to="/tweet/create"
//                 onClick={() => setCreateOpen(false)}
//                 className="flex items-center gap-3 px-4 py-3 hover:bg-blue-100"
//               >
//                 <PencilLine size={18} />
//                 Create Tweet
//               </Link>
//             </div>
//           )}
//         </div>

//         {/* Notification */}

//         <button className="hover:text-red-600 transition cursor-pointer">
//           <Bell />
//         </button>

//         {/* PROFILE */}

//         <div className="relative" ref={profileRef}>
//           <button
//             onClick={() => {
//               setProfileOpen((prev) => !prev);
//               setCreateOpen(false);
//             }}
//             className="rounded-full border-2 border-red-500 w-11 h-11 overflow-hidden cursor-pointer"
//           >
//             <img
//               src={user?.avatar?.url}
//               alt={user?.fullname}
//               className="w-full h-full object-cover"
//             />
//           </button>

//           {profileOpen && (
//             <div className="absolute right-0 mt-3 w-52 bg-gray-100 rounded-md shadow-xl  overflow-hidden">
//               {/* User Info */}

//               <div className="px-4 py-4 border-b">
//                 <div className="flex gap-3">
//                   <img
//                     src={user?.avatar?.url}
//                     alt={user?.fullname}
//                     className="w-12 h-12 rounded-full object-cover"
//                   />

//                   <div>
//                     <h3 className="font-semibold text-gray-800">
//                       {user?.fullname}
//                     </h3>

//                     <p className="text-sm text-gray-500 break-all">
//                       {user?.email}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Menu */}

//               <div>
//                 {user ? (
//                   <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-red-50 text-red-600 cursor-pointer">
//                     <LogOut size={18} />
//                     Logout
//                   </button>
//                 ) : (
//                   <button className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-100 cursor-pointer">
//                     <LogIn size={18} />
//                     Login
//                   </button>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Navbar;


import { useEffect, useRef, useState } from "react";
import { Search, Bell, Plus, Upload, PencilLine, LogIn, LogOut, Settings, Mic } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../store/slices/authSlice";
import { logoutUser } from "../services/auth.service";

const Navbar = ({ onToggleSidebar }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [createOpen, setCreateOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const createRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (createRef.current && !createRef.current.contains(e.target))
        setCreateOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="fixed w-full top-0 h-17 bg-white border-b border-gray-200 z-50 flex items-center justify-between px-4 gap-4">

      {/* Left — hamburger + logo */}
      <div className="flex items-center gap-4 shrink-0">
        <button
          onClick={onToggleSidebar}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
        >
          <span className="flex flex-col gap-1">
            <span className="w-5 h-0.5 bg-gray-700 block" />
            <span className="w-5 h-0.5 bg-gray-700 block" />
            <span className="w-5 h-0.5 bg-gray-700 block" />
          </span>
        </button>

        <Link to="/" className="flex items-center gap-1.5">
          <div className="w-6 h-6 bg-red-600 rounded-md flex items-center justify-center">
            <span className="text-white text-xs font-bold">▶</span>
          </div>
          <span className="text-lg font-semibold ">
            Stream<span className="text-red-600">Hub</span>
          </span>
        </Link>
      </div>

      {/* Center — search */}
      <div className="flex items-center flex-1 max-w-xl">
        <input
          type="text"
          placeholder="Search"
          className="flex-1 h-10 px-4 border border-gray-300 border-r-0 rounded-l-full text-md outline-none focus:border-blue-500 bg-white"
        />
        <button className="h-10 px-3 border border-gray-300 rounded-r-full bg-gray-100 hover:bg-gray-200 cursor-pointer transition-colors flex items-center">
          <Search size={19} className="text-gray-600" />
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3 shrink-0">

        {/* Create dropdown */}
        <div className="relative" ref={createRef}>
          <button
            onClick={() => { setCreateOpen((p) => !p); setProfileOpen(false); }}
            className="flex items-center gap-1.5 h-9 px-3 border border-gray-400 rounded-full text-sm font-medium hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <Plus size={16} /> Create
          </button>

          {createOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden z-50">
              <Link
                to="/upload"
                onClick={() => setCreateOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors"
              >
                <Upload size={16} className="text-gray-500" /> Upload video
              </Link>
              <Link
                to="/tweet/create"
                onClick={() => setCreateOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors"
              >
                <PencilLine size={16} className="text-gray-500" /> Create tweet
              </Link>
            </div>
          )}
        </div>

        {/* Notification */}
        <button className="relative w-10 h-10 flex items-center justify-center rounded-full cursor-pointer hover:bg-gray-100 transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full border-2 border-white" />
        </button>

        {/* Profile dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setProfileOpen((p) => !p); setCreateOpen(false); }}
            className="w-11 h-11 rounded-full border border-red-600 overflow-hidden shrink-0 cursor-pointer"
          >
            {user?.avatar?.url ? (
              <img src={user.avatar.url} alt={user.fullname} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-red-100 flex items-center justify-center text-red-600 font-semibold text-sm">
                {user?.fullname?.[0]?.toUpperCase()}
              </div>
            )}
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden z-50">
              {/* User info */}
              <div className="px-4 py-3 border-b border-gray-100 flex gap-3 items-center">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                  {user?.avatar?.url ? (
                    <img src={user.avatar.url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-red-100 flex items-center justify-center text-red-600 font-semibold">
                      {user?.fullname?.[0]}
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{user?.fullname}</p>
                  <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                </div>
              </div>

              {/* Menu items */}
              <div className="py-1">
                <Link
                  to={`/channel/${user?.username}`}
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors"
                >
                  My Channel
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors"
                >
                  <Settings size={16} className="text-gray-500" /> Settings
                </Link>
                <div className="h-px bg-gray-100 my-1" />
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={16} /> Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
