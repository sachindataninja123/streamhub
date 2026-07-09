import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { getPlaylistById } from "../services/playlist.service";

const PlaylistDetails = () => {
  const { playlistId } = useParams();

  useEffect(() => {
    fetchPlaylist();
  }, []);

  const fetchPlaylist = async () => {
    const res = await getPlaylistById(playlistId);

    console.log(res.data);
  };

  return <div></div>;
};

export default PlaylistDetails;
