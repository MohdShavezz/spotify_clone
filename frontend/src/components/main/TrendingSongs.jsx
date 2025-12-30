import { usePlayer } from "../../context/PlayerContext";
import SongCard from "./SongCard";

const TrendingSongs = () => {
  const { dummySongs } = usePlayer();
  if (!dummySongs || dummySongs.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">No songs available</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {dummySongs.map((song) => (
        <SongCard key={song._id} song={song} />
      ))}
    </div>
  );
};

export default TrendingSongs;