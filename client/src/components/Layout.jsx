import { useDispatch } from "react-redux";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { getCurrentUser } from "../services/auth.service";
import { logout, setLoading, setUser } from "../store/slices/authSlice";
import { useState } from "react";
import CreateTweetModal from "./CreateTweetModal";
import CreatePlaylistModal from "./CreatePlaylistModal";
import AddToPlaylistModal from "./AddToPlaylistModel";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getCurrentUser();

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
    <div className="flex flex-col min-h-screen">
      <CreateTweetModal />
      <CreatePlaylistModal />
      <AddToPlaylistModal />

      <Navbar onToggleSidebar={() => setSidebarOpen((p) => !p)} />
      <div className="flex flex-1">
        <Sidebar isOpen={sidebarOpen} />

        <main
          className={`flex-1 overflow-y-auto transition-all mt-18 ${
            sidebarOpen ? "ml-60" : "ml-0"
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
