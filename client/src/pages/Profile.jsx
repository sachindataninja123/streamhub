import {
  Calendar,
  Mail,
  User,
  Camera,
  Pencil,
  LogOut,
} from "lucide-react";
import { getCurrentUser, logoutUser } from "../services/auth.service";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice";

const Profile = () => {
  const user = useSelector((state) => state.auth.user);
  const { tweets } = useSelector((state) => state.tweet);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      dispatch(logout());
      navigate("/login", { replace: true });
    } catch (error) {
      console.log(error);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-100">
        <div className="text-zinc-400 animate-pulse">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-5 bg-zinc-100">
      {/* Cover Image */}
      <div className="relative h-48 sm:h-64 lg:h-72 w-full bg-zinc-300">
        {user.coverImage?.url ? (
          <img
            src={user.coverImage.url}
            alt="Cover"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-linear-to-br from-zinc-300 to-zinc-400" />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="relative -mt-16 sm:-mt-20 flex flex-col lg:flex-row lg:items-end gap-6">
          {/* Avatar */}
          <div className="relative shrink-0 mx-auto lg:mx-0">
            {user.avatar?.url ? (
              <img
                src={user.avatar.url}
                alt={user.fullname}
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-[5px] border-white object-cover shadow-xl"
              />
            ) : (
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-[5px] border-white bg-red-100 text-red-600 flex items-center justify-center text-4xl font-semibold shadow-xl">
                {user.fullname?.[0]?.toUpperCase()}
              </div>
            )}
          </div>

          {/* User Info */}
          <div className="flex-1 pb-2 text-center lg:text-left">
            <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-900">
              {user.fullname}
            </h1>
            <p className="text-base sm:text-lg text-zinc-500 mt-1">
              @{user.username}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-end gap-3 pb-2">
            <Link
              to="/edit-profile"
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition"
            >
              <Pencil size={16} />
              Edit Profile
            </Link>

            <Link
              to="/edit-profile"
              className="flex items-center gap-2 border border-zinc-300 bg-white hover:bg-zinc-50 px-5 py-2.5 rounded-xl text-sm font-medium transition"
            >
              <Camera size={16} />
              Change Avatar
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-10">
          <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 p-6">
            <h2 className="text-zinc-500 text-sm font-medium">Watch History</h2>
            <p className="text-4xl font-bold mt-2 text-red-600">
              {user.watchHistory?.length || 0}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 p-6">
            <h2 className="text-zinc-500 text-sm font-medium">Playlists</h2>
            <p className="text-4xl font-bold mt-2 text-red-600">0</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 p-6">
            <h2 className="text-zinc-500 text-sm font-medium">Tweets</h2>
            <p className="text-4xl font-bold mt-2 text-red-600">
              {tweets?.length || 0}
            </p>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 p-6 sm:p-10 mt-8 mb-10">
          <h2 className="text-xl sm:text-2xl font-bold mb-8 text-zinc-900">
            Profile Information
          </h2>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
            <InfoRow icon={<User />} label="Full Name" value={user.fullname} />
            <InfoRow icon={<Mail />} label="Email" value={user.email} />
            <InfoRow
              icon={<User />}
              label="Username"
              value={`@${user.username}`}
            />
            <InfoRow
              icon={<Calendar />}
              label="Last Updated"
              value={new Date(user.updatedAt).toLocaleDateString()}
            />
            <InfoRow
              icon={<Calendar />}
              label="Date Joined"
              value={new Date(user.createdAt).toLocaleDateString()}
            />
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-100">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 active:scale-95"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div className="flex gap-3.5">
    <span className="text-red-600 mt-1 shrink-0 [&>svg]:w-4.5 [&>svg]:h-4.5">
      {icon}
    </span>
    <div className="min-w-0">
      <p className="text-zinc-400 text-xs font-medium uppercase tracking-wide">
        {label}
      </p>
      <p className="font-semibold text-base text-zinc-900 mt-0.5 truncate">
        {value}
      </p>
    </div>
  </div>
);

export default Profile;