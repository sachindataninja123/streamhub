import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside>
      <NavLink to="/"> 🏠 Home </NavLink>
      <NavLink to="/liked"> 👍 Liked Videos </NavLink>
      <NavLink to="/playlist"> 📋 Playlist </NavLink>
      <NavLink to="/tweets"> 🐦 Tweets </NavLink>
      <NavLink to="/profile"> 👤 Profile </NavLink>
    </aside>
  );
};

export default Sidebar;
