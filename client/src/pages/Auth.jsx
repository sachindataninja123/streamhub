// Login.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../store/slices/authSlice";
// import { loginUser, registerUser } from "../services/userService";

const Auth = () => {
  const [tab, setTab] = useState("login");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  //   const handleLogin = async (e) => {
  //     e.preventDefault();
  //     setLoading(true);
  //     setError("");
  //     try {
  //       const formData = new FormData(e.target);
  //       const data = await loginUser({
  //         email: formData.get("email"),
  //         password: formData.get("password"),
  //       });
  //       dispatch(login({ user: data.user, accessToken: data.accessToken }));
  //       navigate("/");
  //     } catch (err) {
  //       setError(err.response?.data?.message || "Login failed");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   const handleRegister = async (e) => {
  //     e.preventDefault();
  //     setLoading(true);
  //     setError("");
  //     try {
  //       const formData = new FormData(e.target);
  //       const data = await registerUser({
  //         firstName: formData.get("firstName"),
  //         lastName: formData.get("lastName"),
  //         email: formData.get("email"),
  //         password: formData.get("password"),
  //       });
  //       dispatch(login({ user: data.user, accessToken: data.accessToken }));
  //       navigate("/");
  //     } catch (err) {
  //       setError(err.response?.data?.message || "Registration failed");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white border border-gray-200 rounded-xl p-8 w-full max-w-md">
        {/* logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg">S</span>
          </div>
          <span className="text-xl font-medium">StreamHub</span>
        </div>

        {/* tabs */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            onClick={() => setTab("login")}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all
              ${tab === "login" ? "bg-white shadow-sm" : "text-gray-500"}`}
          >
            Log in
          </button>
          <button
            onClick={() => setTab("register")}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all
              ${tab === "register" ? "bg-white shadow-sm" : "text-gray-500"}`}
          >
            Sign up
          </button>
        </div>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        {/* login form */}
        {tab === "login" && (
          <form className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-600">Email or Username</label>
              <input
                name="identifier"
                type="text"
                required
                placeholder="Email or Username"
                className="h-10 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-600">
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPass ? "text" : "password"}
                  required
                  placeholder="Your password"
                  className="h-10 w-full px-3 pr-10 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPass ? "🙈" : "👁️"}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="h-10 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>
        )}

        {/* register form */}
        {tab === "register" && (
          <form className="flex flex-col gap-4">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-600">
                Full Name
              </label>
              <input
                name="fullname"
                type="text"
                required
                placeholder="Sachin Kushwaha"
                className="h-10 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-600">
                Username
              </label>
              <input
                name="username"
                type="text"
                required
                placeholder="sachin"
                className="h-10 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-600">Email</label>
              <input
                name="email"
                type="email"
                required
                placeholder="name@example.com"
                className="h-10 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-600">
                Password
              </label>
              <input
                name="password"
                type="password"
                required
                placeholder="Min. 6 characters"
                className="h-10 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Avatar Upload */}
            <div className="flex items-center gap-4 rounded-lg border border-gray-200 p-3">
              <label
                htmlFor="avatar"
                className="w-20 h-20 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-red-500 transition overflow-hidden bg-gray-50"
              >
                <span className="text-3xl">👤</span>

                <input
                  id="avatar"
                  type="file"
                  name="avatar"
                  accept="image/*"
                  required
                  className="hidden"
                />
              </label>

              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">
                  Avatar <span className="text-red-500">*</span>
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  Upload your profile picture
                </p>

                <label
                  htmlFor="avatar"
                  className="inline-block mt-2 px-3 py-1.5 text-sm bg-red-600 text-white rounded-lg cursor-pointer hover:bg-red-700"
                >
                  Choose Image
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="h-10 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
        )}

        <p className="text-center text-sm text-gray-400 mt-4">
          {tab === "login" ? (
            <>
              Don't have an account?{" "}
              <span
                onClick={() => setTab("register")}
                className="text-red-600 font-medium cursor-pointer"
              >
                Sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setTab("login")}
                className="text-red-600 font-medium cursor-pointer"
              >
                Log in
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default Auth;
