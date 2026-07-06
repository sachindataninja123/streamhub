import { NavLink } from "react-router-dom";
import {
  House,
  Heart,
  ListVideo,
  User,
  MessageCircle,
  Tv,
  Clapperboard,
  History,
  Users,
} from "lucide-react";
import { useSelector } from "react-redux";

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-4 p-3 rounded-xl transition-all duration-200 ${
      isActive
        ? "bg-red-600 text-white shadow-md"
        : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <aside className="w-60 h-[calc(100vh-64px)] sticky top-16 border-r border-zinc-800 p-4 flex flex-col gap-2">
      
      <NavLink to="/" className={navLinkClass}>
        <House size={22} />
        Home
      </NavLink>

      <NavLink to="/liked" className={navLinkClass}>
        <Heart size={22} />
        Liked
      </NavLink>

      <NavLink to="/playlist" className={navLinkClass}>
        <ListVideo size={22} />
        Playlist
      </NavLink>

      <NavLink to="/tweets" className={navLinkClass}>
        <MessageCircle size={22} />
        Tweets
      </NavLink>

      <NavLink to="/history" className={navLinkClass}>
        <History size={22} />
        History
      </NavLink>

      <NavLink to="/subscriptions" className={navLinkClass}>
        <Users size={22} />
        Subscriptions
      </NavLink>

      <NavLink
        to={user ? `/channel/${user.username}` : "/login"}
        className={navLinkClass}
      >
        <Tv size={22} />
        My Channel
      </NavLink>

      <NavLink to="/my-videos" className={navLinkClass}>
        <Clapperboard size={22} />
        My Videos
      </NavLink>

      <NavLink to="/profile" className={navLinkClass}>
        <User size={22} />
        Profile
      </NavLink>
    </aside>
  );
};

export default Sidebar;
