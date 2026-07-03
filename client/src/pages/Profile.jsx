import {
  Calendar,
  Mail,
  User,
  Camera,
  Pencil,
  Image,
  LogOut,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getCurrentUser, logoutUser } from "../services/auth.service";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice";

const Profile = () => {
  const user = useSelector((state) => state.auth.user);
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
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-100">
        <h1 className="text-2xl font-semibold text-zinc-500">User not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-100 ">
      {/* Cover Image */}
      <div className="relative h-70 w-full bg-zinc-900">
        <img
          src={
            user.coverImage?.url ||
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          }
          alt="Cover"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="w-full mx-auto px-8">
        {/* Header */}
        <div className="relative -mt-24 flex flex-col lg:flex-row lg:items-end gap-8">
          {/* Avatar */}
          <div className="relative">
            <img
              src={user.avatar?.url}
              alt={user.fullname}
              className="w-48 h-48 rounded-full border-[6px] border-white object-cover shadow-2xl"
            />
          </div>

          {/* User Info */}
          <div className="flex-1 pb-6">
            <h1 className="text-3xl mt-3 font-semibold text-zinc-900">
              {user.fullname}
            </h1>

            <p className="text-xl text-zinc-500 mt-2">@{user.username}</p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pb-6">
            <Link
              to="/edit-profile"
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-medium transition"
            >
              <Pencil size={18} />
              Edit Profile
            </Link>

            <Link
              to="/edit-profile"
              className="flex items-center gap-2 border border-zinc-300 bg-white hover:bg-zinc-100 px-6 py-3 rounded-xl transition"
            >
              <Camera size={18} />
              Change Avatar
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-zinc-500 text-lg">Watch History</h2>

            <p className="text-5xl font-bold mt-3 text-red-600">
              {user.watchHistory?.length || 0}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-zinc-500 text-lg">Playlists</h2>

            <p className="text-5xl font-bold mt-3 text-red-600">0</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-zinc-500 text-lg">Tweets</h2>

            <p className="text-5xl font-bold mt-3 text-red-600">0</p>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-lg p-10 mt-10 mb-10">
          <h2 className="text-3xl font-bold mb-8">Profile Information</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <User className="text-red-600 mt-1" />

              <div>
                <p className="text-zinc-500 text-sm">Full Name</p>

                <p className="font-semibold text-lg">{user.fullname}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="text-red-600 mt-1" />

              <div>
                <p className="text-zinc-500 text-sm">Email</p>

                <p className="font-semibold text-lg">{user.email}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <User className="text-red-600 mt-1" />

              <div>
                <p className="text-zinc-500 text-sm">Username</p>

                <p className="font-semibold text-lg">@{user.username}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Calendar className="text-red-600 mt-1" />

              <div>
                <p className="text-zinc-500 text-sm">Last Updated</p>

                <p className="font-semibold text-lg">
                  {new Date(user.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Date Joined */}
            <div className="flex gap-4">
              <Calendar className="text-red-600 mt-1" />

              <div>
                <p className="text-zinc-500 text-sm">Date Joined</p>

                <p className="font-semibold text-lg">
                  {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg transition-all duration-200 active:scale-95"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
