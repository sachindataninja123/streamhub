import { NavLink } from "react-router-dom";
import { House, Heart, ListVideo, User, MessageCircle } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="w-60 h-[calc(100vh-64px)] sticky top-16 border-r border-zinc-800 p-4 flex flex-col gap-2">
      <NavLink
        to="/"
        className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-300"
      >
        <House size={22} />
        Home
      </NavLink>

      <NavLink
        to="/liked"
        className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-300"
      >
        <Heart size={22} />
        Liked
      </NavLink>

      <NavLink
        to="/playlist"
        className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-300"
      >
        <ListVideo size={22} />
        Playlist
      </NavLink>

      <NavLink
        to="/tweets"
        className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-300"
      >
        <MessageCircle size={22} />
        Tweets
      </NavLink>

      <NavLink
        to="/profile"
        className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-300"
      >
        <User size={22} />
        Profile
      </NavLink>
    </aside>
  );
};

export default Sidebar;
