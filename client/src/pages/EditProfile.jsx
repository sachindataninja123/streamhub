import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Camera, Image, Save } from "lucide-react";
import {
  updateAccount,
  updateAvatar,
  updateCoverImage,
  updatePassword,
} from "../services/auth.service";
import { setUser } from "../store/slices/authSlice";

const EditProfile = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const [fullname, setFullname] = useState(user?.fullname || "");
  const [username, setUsername] = useState(user?.username || "");

  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [avatar, setAvatar] = useState(null);
  const [coverImage, setCoverImage] = useState(null);

  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // Update fullname & username
  const handleAccountUpdate = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await updateAccount({
        fullname,
        username,
      });

      dispatch(setUser(res.data));

      alert("Profile updated successfully");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  //update password
  const handlePasswordUpdate = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await updatePassword({
        password,
        newPassword,
      });

      dispatch(setUser(res.data));

      alert("Password updated successfully");
    } catch (error) {
      console.log(err);
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Update Avatar
  const handleAvatarUpdate = async (e) => {
    e.preventDefault();

    if (!avatar) {
      return alert("Choose an avatar first");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("avatar", avatar);

      const res = await updateAvatar(formData);

      dispatch(setUser(res.data));

      setAvatar(null);

      alert("Avatar updated successfully");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  // Update Cover
  const handleCoverUpdate = async (e) => {
    e.preventDefault();

    if (!coverImage) {
      return alert("Choose a cover image first");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("coverImage", coverImage);

      const res = await updateCoverImage(formData);

      dispatch(setUser(res.data));

      setCoverImage(null);

      alert("Cover image updated successfully");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-100 py-10 px-5">
      <div className="w-full mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-10">Edit Profile</h1>

        {/* Account Details */}
        <form
          onSubmit={handleAccountUpdate}
          className="shadow-lg rounded-xl p-6 mb-8"
        >
          <h2 className="text-xl font-semibold mb-5">Account Details</h2>

          <div className="flex  justify-between w-full gap-8">
            <div className="w-[50%]">
              <label className="block text-gray-500 mb-2 font-medium">
                Full Name
              </label>

              <input
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>

            <div className="w-[50%]">
              <label className="block mb-2 font-medium text-gray-500">
                Username
              </label>

              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>
          </div>

          <button
            disabled={loading}
            className="mt-6 flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
          >
            <Save size={18} />
            Save Changes
          </button>
        </form>

        {/* password Update */}
        <form
          onSubmit={handlePasswordUpdate}
          className="shadow-lg rounded-xl p-6 mb-8"
        >
          <h2 className="text-xl font-semibold mb-5">Password Change</h2>

          <div className="flex  justify-between w-full gap-8">
            <div className="w-[50%]">
              <label className="block text-gray-500 mb-2 font-medium">
                Old Password
              </label>

              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>

            <div className="w-[50%]">
              <label className="block mb-2 font-medium text-gray-500">
                New Password
              </label>

              <input
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>
          </div>

          <button
            disabled={loading}
            className="mt-6 flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
          >
            <Save size={18} />
            Save Changes
          </button>
        </form>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Avatar Card */}
          <form
            onSubmit={handleAvatarUpdate}
            className="bg-white rounded-2xl shadow-lg p-6 "
          >
            <h2 className="text-xl font-semibold mb-6">Profile Picture</h2>

            <div className="flex flex-col items-center">
              <img
                src={user.avatar?.url}
                alt="Avatar"
                className="w-44 h-44 rounded-full object-cover border-4 border-red-100 shadow-lg"
              />

              <label
                htmlFor="avatar"
                className="mt-6 w-full cursor-pointer rounded-xl border-2 border-dashed border-zinc-300 p-6 text-center hover:border-red-500 hover:bg-red-50 transition"
              >
                <Camera className="mx-auto text-red-600 mb-2" size={28} />
                <p className="font-medium">Choose New Avatar</p>
                <p className="text-sm text-zinc-500 mt-1">JPG, PNG or WEBP</p>
              </label>

              <input
                id="avatar"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setAvatar(e.target.files[0])}
              />

              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-medium transition disabled:opacity-60"
              >
                {loading ? "Updating..." : "Update Avatar"}
              </button>
            </div>
          </form>

          {/* Cover Image Card */}
          <form
            onSubmit={handleCoverUpdate}
            className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 "
          >
            <h2 className="text-xl font-semibold mb-6">Cover Image</h2>

            <img
              src={
                user.coverImage?.url ||
                "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
              }
              alt="Cover"
              className="w-full h-72 rounded-xl object-cover shadow"
            />

            <label
              htmlFor="cover"
              className="mt-6 flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed border-zinc-300 p-6 hover:border-red-500 hover:bg-red-50 transition"
            >
              <Image size={28} className="text-red-600" />

              <div className="text-center">
                <p className="font-medium">Choose New Cover Image</p>
                <p className="text-sm text-zinc-500">
                  Recommended size: 1500 × 500
                </p>
              </div>
            </label>

            <input
              id="cover"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setCoverImage(e.target.files[0])}
            />

            <button
              type="submit"
              disabled={loading}
              className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-medium transition disabled:opacity-60"
            >
              {loading ? "Updating..." : "Update Cover Image"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
