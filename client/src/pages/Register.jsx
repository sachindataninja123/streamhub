import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/auth.service";

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const formData = new FormData(e.target);

      await registerUser(formData);

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg">S</span>
          </div>
          <span className="text-xl font-medium">StreamHub</span>
        </div>

        <div className="text-left mb-8">
          <h1 className="text-xl font-semibold">Register</h1>
        </div>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <form
          onSubmit={handleRegister}
          className="space-y-4"
          encType="multipart/form-data"
        >
          <input
            name="fullname"
            placeholder="Full Name"
            required
            className="w-full border rounded-lg h-10 px-3"
          />

          <input
            name="username"
            placeholder="Username"
            required
            className="w-full border rounded-lg h-10 px-3"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="w-full border rounded-lg h-10 px-3"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className="w-full border rounded-lg h-10 px-3"
          />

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
            disabled={loading}
            className="w-full h-10 bg-red-600 text-white rounded-lg"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-red-600 font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
