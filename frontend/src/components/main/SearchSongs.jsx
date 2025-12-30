import { usePlayer } from "../../context/PlayerContext";
import SongCard from "./SongCard"; 

const SearchSongs = () => {
  const { searchResults } = usePlayer();

  return (
    searchResults.length === 0 ?
      <div className="text-center py-12 text-gray-400">
        No songs found
      </div> :
      <section className="mb-10">
        <h2 className="text-white text-2xl font-bold mb-6">
          Search Results
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {searchResults.map((song) => (
            <SongCard key={song._id} song={song} />
          ))}
        </div>
      </section>
  );
};

export default SearchSongs;