import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../store/slices/authSlice";
import { loginUser } from "../services/auth.service";

const Login = () => {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const formData = new FormData(e.target);

      const identifier = formData.get("identifier");

      const data = await loginUser({
        email: identifier.includes("@") ? identifier : "",
        username: identifier.includes("@") ? "" : identifier,
        password: formData.get("password"),
      });

      dispatch(login(data));
      
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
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
          <h1 className="text-left text-2xl font-semibold">Login</h1>
        </div>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            name="identifier"
            placeholder="Email or Username"
            required
            className="w-full border rounded-lg h-10 px-3"
          />

          <div className="relative">
            <input
              name="password"
              type={showPass ? "text" : "password"}
              required
              placeholder="Password"
              className="w-full border rounded-lg h-10 px-3 pr-10"
            />

            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showPass ? "🙈" : "👁️"}
            </button>
          </div>

          <button
            disabled={loading}
            className="w-full h-10 bg-red-600 text-white rounded-lg"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-red-600 font-medium">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
