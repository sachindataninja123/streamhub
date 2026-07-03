import { useDispatch } from "react-redux";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { getCurrentUser } from "../services/auth.service";
import { logout, setLoading, setUser } from "../store/slices/authSlice";

const Layout = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getCurrentUser();
        console.log(res);

        dispatch(setUser(res.data));
      } catch (err) {
        dispatch(logout());
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchUser();
  }, [dispatch]);
  return (
    <div className="min-h-screen bg-zinc-100">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
