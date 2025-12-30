import { usePlayer } from "../../context/PlayerContext";
import SongCard from "./SongCard";

const RecentlyPlayed = () => {
  const { recentlyPlayed } = usePlayer();

  return (
    (!recentlyPlayed || recentlyPlayed.length === 0) ?
      <div className="text-center py-12">
        <p className="text-gray-400">No songs</p>
      </div> :
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {recentlyPlayed.slice(0, 2).map(song => (
          <SongCard
            key={`recent-${song._id}`}
            song={song}
          />
        ))}
      </div>
  );
};

export default RecentlyPlayed;