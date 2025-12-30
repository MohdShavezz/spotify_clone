import { usePlayer } from "../../context/PlayerContext";
import { useUser } from "../../context/UserContext";
import SongCard from "./SongCard";

const LikedSongsList = () => {
  const { user } = useUser();
  const { dummySongs } = usePlayer();

  if (!user || !user.liked) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">Please login to see your liked songs</p>
      </div>
    );
  }

  const likedSongs = dummySongs.filter(song =>
    user.liked.includes(song._id)
  );

  if (likedSongs.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">You haven't liked any songs yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {likedSongs.map((song) => (
        <SongCard key={song._id} song={song} />
      ))}
    </div>
  );
};

export default LikedSongsList;