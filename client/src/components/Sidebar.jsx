import { NavLink } from "react-router-dom";
import {
  Home,
  ThumbsUp,
  ListVideo,
  User,
  MessageCircle,
  Tv,
  Clapperboard,
  History,
  Users,
  ChevronDown,
  Link,
  ChevronRight,
  Clock,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { getSubscribedChannels } from "../services/subscription.service";

const Sidebar = ({ isOpen = true }) => {
  const { user } = useSelector((state) => state.auth);
  const [subscriptions, setSubscriptions] = useState([]);
  const [showAllSubs, setShowAllSubs] = useState(false);

  const fetchChannels = async () => {
    try {
      const res = await getSubscribedChannels(user._id);
      setSubscriptions(res.data.subscribedChannels);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchChannels();
    }
  }, [user]);

  const visibleSubs = showAllSubs ? subscriptions : subscriptions.slice(0, 4);

  const link = ({ isActive }) =>
    `flex items-center gap-4 px-3 py-3 rounded-lg text-[15px] font-medium transition-colors w-full text-left
    ${isActive ? "bg-gray-300 font-semibold" : "hover:bg-gray-200 text-gray-700"}`;

  if (!isOpen) return null;

  return (
    <aside className="fixed top-17 left-1 w-60 h-[calc(100vh-68px)] border-r border-gray-200 overflow-y-auto bg-white z-40">
      {/* Main */}
      <NavLink to="/" end className={link}>
        <Home size={20} /> Home
      </NavLink>

      <NavLink to="/community" className={link}>
        <Users size={20} /> Community
      </NavLink>

      <div className="h-px bg-gray-200 my-2" />

      {/* Subscriptions */}
      <NavLink
        to="/subscriptions"
        className="w-full flex items-center  justify-between  hover:bg-gray-200 rounded-lg relative"
      >
        <p className="text-md font-semibold text-gray-600  tracking-wide px-3 py-2 ">
          Subscriptions
        </p>
        <p className="absolute right-20 text-gray-500">
          <ChevronRight size={20} />
        </p>
      </NavLink>

      {visibleSubs.map((sub) => (
        <NavLink
          key={sub.channel._id}
          to={`/channel/${sub.channel.username}`}
          className="flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {sub.channel.avatar?.url ? (
            <img
              src={sub.channel.avatar.url}
              alt=""
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-xs font-semibold shrink-0">
              {sub.channel.username?.charAt(0).toUpperCase()}
            </div>
          )}
          <span className="text-[14px] text-gray-700 truncate">
            {sub.channel.username}
          </span>
        </NavLink>
      ))}

      {subscriptions.length > 4 && (
        <button
          onClick={() => setShowAllSubs((p) => !p)}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-lg hover:bg-gray-100 text-sm text-gray-600 transition-colors"
        >
          <ChevronDown
            size={18}
            className={`transition-transform ${showAllSubs ? "rotate-180" : ""}`}
          />
          {showAllSubs ? "Show less" : `Show ${subscriptions.length - 4} more`}
        </button>
      )}

      <div className="h-px bg-gray-200 my-2" />

      {/* You section */}
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-2">
        You
      </p>

      <NavLink to={`/channel/${user?.username}`} className={link}>
        <Tv size={20} /> Your Channel
      </NavLink>
      <NavLink to="/history" className={link}>
        <History size={20} /> History
      </NavLink>
      <NavLink to="/playlist" className={link}>
        <ListVideo size={20} /> Playlists
      </NavLink>
      <NavLink to="/watch-later" className={link}>
      <Clock size={20} /> Watch Later
      </NavLink>
      <NavLink to="/liked" className={link}>
        <ThumbsUp size={20} /> Liked Videos
      </NavLink>
      <NavLink to="/my-videos" className={link}>
        <Clapperboard size={20} /> Your Videos
      </NavLink>
      <NavLink to="/profile" className={link}>
        <User size={20} /> Profile
      </NavLink>
    </aside>
  );
};

export default Sidebar;
