import React from "react";
import { Routes, Route } from "react-router-dom";
import LikedVideos from "./pages/LikedVideos";
import Profile from "./pages/Profile";
import Upload from "./pages/Upload";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import VideoPlayer from "./pages/VideoPlayer";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EditProfile from "./pages/EditProfile";
import MyChannel from "./pages/MyChannel";
import MyVideos from "./pages/MyVideo";
import EditVideo from "./pages/EditVideo";
import History from "./pages/History";
import Subscriptions from "./pages/Subscriptions";
import Community from "./pages/Community";
import MyPostsPage from "./pages/MyPostPage";
import MyPlaylists from "./pages/MyPlaylists";
import PlaylistDetails from "./pages/PlaylistDetails";
import WatchLater from "./pages/WatchLater";

const App = () => {
  return (
    <Routes>
      {/* public routes - no sidebar */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* all pages inside one layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/video/:id" element={<VideoPlayer />} />

        {/* protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/upload" element={<Upload />} />
          <Route path="/profile/:userId" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/liked" element={<LikedVideos />} />
          <Route path="/playlist" element={<MyPlaylists />} />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/watch/:videoId" element={<VideoPlayer />} />
          <Route path="/channel/:username" element={<MyChannel />} />
          <Route path="/my-videos" element={<MyVideos />} />
          <Route path="/videos/:videoId/edit" element={<EditVideo />} />
          <Route path="/history" element={<History />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          <Route path="/my-posts" element={<MyPostsPage />} />
          <Route
            path="/playlist/:playlistId"
            element={<PlaylistDetails />}
          />{" "}
          <Route path="/watch-later" element={<WatchLater />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default App;
