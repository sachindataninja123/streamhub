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
import socket from "../socket/socket";
import { useSelector } from "react-redux";
import { addNotification } from "../store/slices/notificationSlice";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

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

  // useEffect(() => {

  //   if (!user?._id) return;

  //   socket.connect();

  //   const handleConnect = () => {
  //     console.log("Socket Connected:", socket.id);

  //     console.log("Connected?", socket.connected);
  //     console.log("Socket ID:", socket.id);

  //     socket.emit("join", user._id);

  //     console.log("Join emitted:", user._id);
  //   };

  //   socket.on("connect", handleConnect);
  //   socket.on("notification", (notification) => {
  //     console.log("New Notification:", notification);
  //     dispatch(addNotification(notification));
  //   });

  //   return () => {
  //     socket.off("connect", handleConnect);
  //     socket.off("notification");
  //     socket.disconnect();
  //   };
  // }, [user]);

  useEffect(() => {
    if (!user?._id) return;

    socket.connect();

    const handleConnect = () => {
      console.log("Socket Connected:", socket.id);

      socket.emit("join", user._id);
    };

    const handleNotification = (notification) => {
      console.log("New Notification:", notification);
      console.log("Listener instance:", Math.random());

      console.log("Recieved notification: ", notification._id);
      dispatch(addNotification(notification));
    };

    socket.on("connect", handleConnect);
    socket.on("notification", handleNotification);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("notification", handleNotification);
      socket.disconnect();
    };
  }, [user?._id, dispatch]);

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
